import crypto from 'crypto';
import mongoose from 'mongoose';
import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private (or authenticated / guest with user reference)
export const createOrder = async (req, res) => {
  try {
    const { products, address, paymentMethod } = req.body;

    if (!products || !Array.isArray(products) || products.length === 0) {
      return res.status(400).json({ message: 'No shoe items in order' });
    }

    if (!address || !address.fullName || !address.phone || !address.street || !address.city || !address.state || !address.pincode) {
      return res.status(400).json({ message: 'Please provide full delivery address details' });
    }

    // Validate stock and calculate authoritative server-side total
    let subtotal = 0;
    const verifiedItems = [];
    for (const item of products) {
      const qty = Math.max(1, Number(item.quantity) || 1);
      let productDoc = null;
      if (item.product && mongoose.Types.ObjectId.isValid(item.product)) {
        productDoc = await Product.findById(item.product);
      } else if (item.name) {
        productDoc = await Product.findOne({ name: item.name });
      }
      if (!productDoc) {
        return res.status(400).json({ message: `Product not found: ${item.name || item.product}` });
      }
      if (productDoc.stock < qty) {
        return res.status(400).json({ message: `Insufficient stock for ${productDoc.name} (Available: ${productDoc.stock})` });
      }
      subtotal += productDoc.price * qty;
      verifiedItems.push({
        product: productDoc._id,
        name: productDoc.name,
        image: productDoc.image,
        size: item.size || 'UK 8',
        quantity: qty,
        price: productDoc.price,
      });
    }

    const deliveryFee = subtotal >= 999 ? 0 : 99;
    const computedTotal = subtotal + deliveryFee;

    // Determine user: if req.user is set via auth middleware, use req.user._id
    // Otherwise create an isolated guest user record without colliding with existing accounts
    let userId = req.user ? req.user._id : null;
    const safeEmail = address.email ? String(address.email).trim().toLowerCase() : '';
    if (!userId) {
      const guestEmail = `guest-${Date.now()}-${crypto.randomBytes(3).toString('hex')}@dkkicks.com`;
      const guestUser = await User.create({
        name: address.fullName,
        email: guestEmail,
        password: crypto.randomBytes(16).toString('hex'),
        role: 'user',
      });
      userId = guestUser._id;
    }

    const order = new Order({
      user: userId,
      products: verifiedItems,
      totalAmount: computedTotal,
      address: {
        ...address,
        email: safeEmail || 'guest@dkkicks.com',
      },
      paymentMethod: paymentMethod || 'Cash on Delivery',
      status: 'Pending',
    });

    const createdOrder = await order.save();

    // Decrement verified product stock
    for (const item of verifiedItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity },
      });
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error creating order' });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching your orders' });
  }
};

// @desc    Get all orders (Admin)
// @route   GET /api/orders
// @access  Private/Admin
export const getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error fetching all orders' });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    // Check if admin or owner of order
    if (req.user.role === 'admin' || order.user._id.toString() === req.user._id.toString()) {
      res.json(order);
    } else {
      res.status(403).json({ message: 'Not authorized to view this order' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Invalid order ID or server error' });
  }
};

// @desc    Update order status
// @route   PUT /api/orders/:id/status
// @access  Private/Admin
export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const validStatuses = ['Pending', 'Confirmed', 'Shipped', 'Delivered', 'Cancelled'];

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid order status' });
    }

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    const prevStatus = order.status;
    order.status = status;
    const updatedOrder = await order.save();

    // Restore stock when an active order is cancelled
    if (prevStatus !== 'Cancelled' && status === 'Cancelled') {
      for (const item of order.products) {
        if (item.product) {
          await Product.findByIdAndUpdate(item.product, {
            $inc: { stock: item.quantity },
          });
        }
      }
    }

    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error updating order status' });
  }
};

// @desc    Get Admin Dashboard Stats from MongoDB
// @route   GET /api/orders/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
  try {
    const totalOrders = await Order.countDocuments({});
    const totalProducts = await Product.countDocuments({});
    const totalUsers = await User.countDocuments({});
    const pendingOrders = await Order.countDocuments({ status: 'Pending' });
    const deliveredOrders = await Order.countDocuments({ status: 'Delivered' });

    // Aggregate total sales in ₹
    const salesAggregation = await Order.aggregate([
      { $match: { status: { $ne: 'Cancelled' } } },
      { $group: { _id: null, totalSales: { $sum: '$totalAmount' } } },
    ]);
    const totalSales = salesAggregation.length > 0 ? salesAggregation[0].totalSales : 0;

    // Recent 5 orders
    const recentOrders = await Order.find({})
      .populate('user', 'name email')
      .sort({ createdAt: -1 })
      .limit(6);

    // Products by category breakdown
    const categoryBreakdown = await Product.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]);

    res.json({
      totalSales,
      totalOrders,
      totalProducts,
      totalUsers,
      pendingOrders,
      deliveredOrders,
      recentOrders,
      categoryBreakdown,
    });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error computing dashboard statistics' });
  }
};
