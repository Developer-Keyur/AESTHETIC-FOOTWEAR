import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ShoppingBag, ArrowRight, CheckCircle2, ShieldCheck, Truck, ArrowLeft } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrderApi, getImageUrl } from '../services/api';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, subtotal, deliveryFee, totalAmount, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [checkoutStep, setCheckoutStep] = useState(1); // 1 = Cart list, 2 = Address & Payment, 3 = Order Confirmed
  const [placedOrder, setPlacedOrder] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    fullName: user ? user.name : '',
    email: user ? user.email : '',
    phone: '',
    street: '',
    city: '',
    state: 'Karnataka',
    pincode: '',
    paymentMethod: 'Cash on Delivery',
  });

  useEffect(() => {
    if (user) {
      setFormData((prev) => ({
        ...prev,
        fullName: prev.fullName || user.name || '',
        email: prev.email || user.email || '',
      }));
    }
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.fullName || !formData.phone || !formData.street || !formData.city || !formData.pincode) {
      setErrorMsg('Please fill in all address and contact details.');
      return;
    }

    try {
      setSubmitting(true);

      const orderPayload = {
        products: cartItems.map((item) => ({
          product: item.product,
          name: item.name,
          image: item.image,
          size: item.size,
          quantity: item.quantity,
          price: item.price,
        })),
        address: {
          fullName: formData.fullName,
          email: formData.email || (user ? user.email : 'guest@dkkicks.com'),
          phone: formData.phone,
          street: formData.street,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },
        totalAmount: totalAmount,
        paymentMethod: formData.paymentMethod,
      };

      const result = await createOrderApi(orderPayload);
      setPlacedOrder(result);
      clearCart();
      setCheckoutStep(3);
    } catch (err) {
      console.error('Order submission failed', err);
      setErrorMsg(err.response?.data?.message || 'Failed to place order. Please check backend connection.');
    } finally {
      setSubmitting(false);
    }
  };

  // Step 3: Confirmation Screen
  if (checkoutStep === 3 && placedOrder) {
    return (
      <div className="container section-padding">
        <div className="order-success-card">
          <div className="success-icon-wrap">
            <CheckCircle2 size={56} className="success-check-icon" />
          </div>
          <h1 className="success-title">ORDER PLACED SUCCESSFULLY!</h1>
          <p className="success-subtitle">
            Thank you for shopping with DK KICKS. Your footwear order has been confirmed.
          </p>

          <div className="order-summary-box">
            <div className="summary-row">
              <span className="row-label">Order ID:</span>
              <span className="row-val font-mono">{placedOrder._id}</span>
            </div>
            <div className="summary-row">
              <span className="row-label">Total Amount:</span>
              <span className="row-val price-highlight">₹{Number(placedOrder.totalAmount).toLocaleString('en-IN')}</span>
            </div>
            <div className="summary-row">
              <span className="row-label">Payment Method:</span>
              <span className="row-val">{placedOrder.paymentMethod}</span>
            </div>
            <div className="summary-row">
              <span className="row-label">Delivery Address:</span>
              <span className="row-val">
                {placedOrder.address.street}, {placedOrder.address.city}, {placedOrder.address.state} - {placedOrder.address.pincode}
              </span>
            </div>
            <div className="summary-row">
              <span className="row-label">Order Status:</span>
              <span className="badge badge-status-pending">{placedOrder.status || 'Pending'}</span>
            </div>
          </div>

          <div className="success-actions">
            <Link to="/my-orders" className="btn btn-primary btn-lg">
              Track My Orders
            </Link>
            <Link to="/collection" className="btn btn-secondary btn-lg">
              Continue Shoe Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // Empty Cart State
  if (cartItems.length === 0 && checkoutStep === 1) {
    return (
      <div className="container section-padding">
        <div className="empty-cart-card">
          <div className="empty-icon">
            <ShoppingBag size={56} />
          </div>
          <h2>YOUR FOOTWEAR CART IS EMPTY</h2>
          <p>You haven't added any shoes to your shopping bag yet.</p>
          <Link to="/collection" className="btn btn-primary btn-lg">
            Explore Footwear Collection <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="cart-page container section-padding">
      <div className="cart-page-header">
        <span className="section-badge">Shopping Bag</span>
        <h1 className="section-title">
          {checkoutStep === 1 ? 'YOUR FOOTWEAR CART' : 'DELIVERY & CHECKOUT'}
        </h1>
      </div>

      <div className="cart-layout-grid">
        {/* Left Column: Cart Items or Address Form */}
        <div className="cart-main-col">
          {checkoutStep === 1 ? (
            <div className="cart-items-list">
              {cartItems.map((item) => {
                const imageSrc = getImageUrl(item.image);
                return (
                  <div key={`${item.product}-${item.size}`} className="cart-item-card">
                    {/* ONE product image */}
                    <div className="cart-item-image-wrap">
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="cart-item-image"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                    </div>

                    <div className="cart-item-details">
                      <h3 className="cart-item-name">
                        <Link to={`/product/${item.product}`}>{item.name}</Link>
                      </h3>
                      <div className="cart-item-meta">
                        <span className="meta-pill">Size: {item.size}</span>
                        <span className="meta-price">₹{Number(item.price).toLocaleString('en-IN')} / pair</span>
                      </div>

                      <div className="cart-item-actions-row">
                        {/* Quantity Counter */}
                        <div className="quantity-counter">
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(item.product, item.size, item.quantity - 1)}
                          >
                            -
                          </button>
                          <span className="qty-value">{item.quantity}</span>
                          <button
                            type="button"
                            className="qty-btn"
                            onClick={() => updateQuantity(item.product, item.size, item.quantity + 1)}
                          >
                            +
                          </button>
                        </div>

                        <div className="cart-item-total-price">
                          ₹{Number(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>

                        {/* Remove Button */}
                        <button
                          type="button"
                          className="cart-remove-btn"
                          onClick={() => removeFromCart(item.product, item.size)}
                          title="Remove Shoe"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}

              <div className="cart-continue-row">
                <Link to="/collection" className="btn btn-secondary btn-sm">
                  <ArrowLeft size={16} /> Continue Shoe Shopping
                </Link>
              </div>
            </div>
          ) : (
            /* Step 2: Delivery Address and Payment details */
            <div className="checkout-form-card">
              <button
                type="button"
                className="btn btn-secondary btn-sm mb-4"
                onClick={() => setCheckoutStep(1)}
              >
                <ArrowLeft size={16} /> Back to Cart Items
              </button>

              <h2 className="checkout-heading">Shipping Address (India)</h2>
              {errorMsg && <div className="error-alert-box">{errorMsg}</div>}

              <form id="checkout-form" onSubmit={handlePlaceOrder}>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Full Name *</label>
                    <input
                      type="text"
                      name="fullName"
                      className="form-input"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      placeholder="e.g. Rahul Sharma"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      placeholder="+91 98765 43210"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Email Address *</label>
                  <input
                    type="email"
                    name="email"
                    className="form-input"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    placeholder="name@example.com"
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Street Address & Landmark *</label>
                  <input
                    type="text"
                    name="street"
                    className="form-input"
                    value={formData.street}
                    onChange={handleInputChange}
                    required
                    placeholder="House/Flat No, Building, Street, Area"
                  />
                </div>

                <div className="form-row-3">
                  <div className="form-group">
                    <label className="form-label">City *</label>
                    <input
                      type="text"
                      name="city"
                      className="form-input"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      placeholder="Bengaluru"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">State *</label>
                    <input
                      type="text"
                      name="state"
                      className="form-input"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      placeholder="Karnataka"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">PIN Code *</label>
                    <input
                      type="text"
                      name="pincode"
                      className="form-input"
                      value={formData.pincode}
                      onChange={handleInputChange}
                      required
                      placeholder="560038"
                    />
                  </div>
                </div>

                <h3 className="checkout-heading" style={{ marginTop: '2rem' }}>
                  Payment Method
                </h3>
                <div className="payment-options-grid">
                  <label className={`payment-option-card ${formData.paymentMethod === 'Cash on Delivery' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="Cash on Delivery"
                      checked={formData.paymentMethod === 'Cash on Delivery'}
                      onChange={handleInputChange}
                    />
                    <div>
                      <div className="payment-opt-title">Cash on Delivery (COD)</div>
                      <div className="payment-opt-desc">Pay in ₹ INR cash/UPI upon shoe delivery</div>
                    </div>
                  </label>

                  <label className={`payment-option-card ${formData.paymentMethod === 'UPI' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="UPI"
                      checked={formData.paymentMethod === 'UPI'}
                      onChange={handleInputChange}
                    />
                    <div>
                      <div className="payment-opt-title">UPI / QR Payment</div>
                      <div className="payment-opt-desc">Google Pay, PhonePe, Paytm (Instant)</div>
                    </div>
                  </label>

                  <label className={`payment-option-card ${formData.paymentMethod === 'CARD' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="paymentMethod"
                      value="CARD"
                      checked={formData.paymentMethod === 'CARD'}
                      onChange={handleInputChange}
                    />
                    <div>
                      <div className="payment-opt-title">Credit / Debit Card</div>
                      <div className="payment-opt-desc">Visa, MasterCard, RuPay</div>
                    </div>
                  </label>
                </div>
              </form>
            </div>
          )}
        </div>

        {/* Right Column: Order Summary in ₹ Indian Rupees */}
        <div className="cart-summary-col">
          <div className="cart-summary-card">
            <h2 className="summary-title">ORDER SUMMARY</h2>

            <div className="summary-breakdown">
              <div className="summary-row">
                <span>Subtotal ({cartItems.reduce((acc, i) => acc + i.quantity, 0)} items)</span>
                <span className="price-val">₹{Number(subtotal).toLocaleString('en-IN')}</span>
              </div>

              <div className="summary-row">
                <span>Delivery Charge</span>
                <span className="price-val">
                  {deliveryFee === 0 ? <strong style={{ color: 'var(--success)' }}>FREE (₹0)</strong> : `₹${deliveryFee}`}
                </span>
              </div>

              <div className="summary-divider"></div>

              <div className="summary-row summary-total-row">
                <span>Total Amount (₹)</span>
                <span className="total-price-val">₹{Number(totalAmount).toLocaleString('en-IN')}</span>
              </div>
            </div>

            {checkoutStep === 1 ? (
              <button
                type="button"
                className="btn btn-primary btn-lg btn-block"
                onClick={() => setCheckoutStep(2)}
              >
                <span>Proceed to Checkout</span>
                <ArrowRight size={18} />
              </button>
            ) : (
              <button
                type="submit"
                form="checkout-form"
                className="btn btn-primary btn-lg btn-block"
                disabled={submitting}
              >
                <span>{submitting ? 'Placing Footwear Order...' : `Place Order (₹${Number(totalAmount).toLocaleString('en-IN')})`}</span>
              </button>
            )}

            <div className="summary-guarantees">
              <div className="guarantee-item">
                <Truck size={16} />
                <span>Pan-India express delivery in 2-4 business days</span>
              </div>
              <div className="guarantee-item">
                <ShieldCheck size={16} />
                <span>100% Secure Checkout in Indian Rupees (₹)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
