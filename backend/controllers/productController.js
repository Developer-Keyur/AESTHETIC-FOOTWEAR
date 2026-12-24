import crypto from 'crypto';
import Product from '../models/Product.js';

const uploadBufferToCloudinary = async (file) => {
  const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
  const apiKey = process.env.CLOUDINARY_API_KEY;
  const apiSecret = process.env.CLOUDINARY_API_SECRET;

  if (!cloudName || !apiKey || !apiSecret) {
    const err = new Error(
      'File upload on Vercel requires CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET, or provide an image URL.'
    );
    err.statusCode = 400;
    throw err;
  }

  const timestamp = Math.floor(Date.now() / 1000);
  const folder = 'dk-kicks';
  const signaturePayload = `folder=${folder}&timestamp=${timestamp}${apiSecret}`;
  const signature = crypto.createHash('sha1').update(signaturePayload).digest('hex');

  const form = new FormData();
  const blob = new Blob([file.buffer], { type: file.mimetype || 'image/jpeg' });
  form.append('file', blob, file.originalname || 'shoe.jpg');
  form.append('api_key', apiKey);
  form.append('timestamp', String(timestamp));
  form.append('folder', folder);
  form.append('signature', signature);

  const res = await fetch(`https://api.cloudinary.com/v1_1/${cloudName}/image/upload`, {
    method: 'POST',
    body: form,
  });
  const data = await res.json();
  if (!res.ok || !data.secure_url) {
    throw new Error(data.error?.message || 'Cloudinary image upload failed');
  }
  return data.secure_url;
};

const resolveUploadedImage = async (file) => {
  if (!file) return null;
  if (file.filename) return `/uploads/${file.filename}`;
  if (file.buffer) return await uploadBufferToCloudinary(file);
  return null;
};

// @desc    Fetch all products with filtering, search, and sorting
// @route   GET /api/products
// @access  Public
export const getProducts = async (req, res) => {
  try {
    const { category, search, featured, sort, minPrice, maxPrice } = req.query;

    const query = {};

    // Category filter
    if (category && category !== 'All' && category !== 'All Shoes') {
      // If category is "Men's", "Women's", etc. or standard
      query.category = category;
    }

    // Keyword search filter
    if (search && search.trim() !== '') {
      query.$or = [
        { name: { $regex: search.trim(), $options: 'i' } },
        { description: { $regex: search.trim(), $options: 'i' } },
        { category: { $regex: search.trim(), $options: 'i' } },
      ];
    }

    // Featured filter
    if (featured === 'true') {
      query.featured = true;
    }

    // Price range filter
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    // Sorting
    let sortOption = { createdAt: -1 };
    if (sort === 'price-low') {
      sortOption = { price: 1 };
    } else if (sort === 'price-high') {
      sortOption = { price: -1 };
    } else if (sort === 'name-asc') {
      sortOption = { name: 1 };
    } else if (sort === 'newest') {
      sortOption = { createdAt: -1 };
    }

    const products = await Product.find(query).sort(sortOption);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message || 'Server error fetching products' });
  }
};

// @desc    Fetch single product by ID
// @route   GET /api/products/:id
// @access  Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Shoe product not found' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Invalid product ID or server error' });
  }
};

// @desc    Create a new product (Admin)
// @route   POST /api/products
// @access  Private/Admin
export const createProduct = async (req, res) => {
  try {
    const { name, category, description, price, originalPrice, sizes, stock, featured, image } = req.body;

    // Determine image path (from uploaded file or body URL)
    let imageUrl = image;
    if (req.file) {
      imageUrl = await resolveUploadedImage(req.file);
    }

    if (!imageUrl) {
      return res.status(400).json({ message: 'One shoe image is required' });
    }

    // Parse sizes if sent as stringified JSON or comma-separated list
    let parsedSizes = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10'];
    if (sizes) {
      if (Array.isArray(sizes)) {
        parsedSizes = sizes;
      } else {
        try {
          parsedSizes = JSON.parse(sizes);
        } catch {
          parsedSizes = sizes.split(',').map((s) => s.trim()).filter(Boolean);
        }
      }
    }

    const numPrice = Number(price) || 0;
    const numOrig = Number(originalPrice) || numPrice;
    const discount = numOrig > numPrice ? Math.round(((numOrig - numPrice) / numOrig) * 100) : 0;

    const product = new Product({
      name: name || 'DK Signature Footwear',
      category: category || 'Sneakers',
      description: description || 'Premium quality athletic and casual shoe built for everyday comfort.',
      price: numPrice,
      originalPrice: numOrig,
      discount,
      sizes: parsedSizes,
      stock: Number(stock) || 25,
      image: imageUrl,
      featured: featured === true || featured === 'true',
    });

    const savedProduct = await product.save();
    res.status(201).json(savedProduct);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message || 'Error creating product' });
  }
};

// @desc    Update a product (Admin)
// @route   PUT /api/products/:id
// @access  Private/Admin
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    const { name, category, description, price, originalPrice, sizes, stock, featured, image } = req.body;

    if (name) product.name = name;
    if (category) product.category = category;
    if (description) product.description = description;
    if (price !== undefined) product.price = Number(price);
    if (originalPrice !== undefined) product.originalPrice = Number(originalPrice);

    if (product.originalPrice > product.price) {
      product.discount = Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100);
    } else {
      product.discount = 0;
    }

    if (stock !== undefined) product.stock = Number(stock);
    if (featured !== undefined) product.featured = featured === true || featured === 'true';

    if (sizes) {
      if (Array.isArray(sizes)) {
        product.sizes = sizes;
      } else {
        try {
          product.sizes = JSON.parse(sizes);
        } catch {
          product.sizes = sizes.split(',').map((s) => s.trim()).filter(Boolean);
        }
      }
    }

    if (req.file) {
      product.image = await resolveUploadedImage(req.file);
    } else if (image) {
      product.image = image;
    }

    const updatedProduct = await product.save();
    res.json(updatedProduct);
  } catch (error) {
    res.status(error.statusCode || 500).json({ message: error.message || 'Error updating product' });
  }
};

// @desc    Delete a product (Admin)
// @route   DELETE /api/products/:id
// @access  Private/Admin
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Shoe product removed successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message || 'Error deleting product' });
  }
};
