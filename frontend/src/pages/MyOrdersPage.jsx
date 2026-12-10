import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Package, Clock, CheckCircle, Truck, AlertCircle, ShoppingBag, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { fetchMyOrdersApi, getImageUrl } from '../services/api';

const MyOrdersPage = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    const loadOrders = async () => {
      try {
        setLoading(true);
        const data = await fetchMyOrdersApi();
        setOrders(data);
      } catch (err) {
        console.error('Error fetching orders', err);
      } finally {
        setLoading(false);
      }
    };

    loadOrders();
  }, [user, navigate]);

  const getStatusBadge = (status) => {
    switch (status) {
      case 'Delivered':
        return <span className="badge badge-status-delivered">Delivered</span>;
      case 'Shipped':
        return <span className="badge badge-status-shipped">Shipped</span>;
      case 'Confirmed':
        return <span className="badge badge-status-confirmed">Confirmed</span>;
      case 'Cancelled':
        return <span className="badge badge-status-cancelled">Cancelled</span>;
      default:
        return <span className="badge badge-status-pending">Pending</span>;
    }
  };

  return (
    <div className="orders-page container section-padding">
      <div className="orders-header">
        <div>
          <span className="section-badge">Customer Account</span>
          <h1 className="section-title">MY FOOTWEAR ORDERS</h1>
          <p className="section-subtitle">
            Track and review your recent shoe purchases placed on DK KICKS.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-spinner-box">
          <div className="spinner"></div>
          <p>Loading your orders...</p>
        </div>
      ) : orders.length === 0 ? (
        <div className="empty-state-card">
          <div className="empty-icon">
            <Package size={56} />
          </div>
          <h2>NO ORDERS FOUND</h2>
          <p>You haven't placed any shoe orders yet.</p>
          <Link to="/collection" className="btn btn-primary">
            Explore Footwear Collection <ArrowRight size={16} />
          </Link>
        </div>
      ) : (
        <div className="orders-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card card">
              <div className="order-card-header">
                <div className="order-meta-info">
                  <div>
                    <span className="meta-label">ORDER ID:</span>
                    <span className="meta-val font-mono">{order._id}</span>
                  </div>
                  <div>
                    <span className="meta-label">PLACED ON:</span>
                    <span className="meta-val">
                      {new Date(order.createdAt || order.orderDate).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <div>
                    <span className="meta-label">TOTAL (₹):</span>
                    <span className="meta-val price-highlight">
                      ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>

                <div className="order-status-wrap">
                  {getStatusBadge(order.status)}
                </div>
              </div>

              {/* Items in this order */}
              <div className="order-items-grid">
                {order.products.map((item, idx) => {
                  const imageSrc = getImageUrl(item.image);
                  return (
                    <div key={idx} className="order-item-mini">
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="order-item-img"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="order-item-info">
                        <div className="order-item-title">{item.name}</div>
                        <div className="order-item-details-text">
                          Size: <strong>{item.size}</strong> | Qty: <strong>{item.quantity}</strong>
                        </div>
                        <div className="order-item-price-text">
                          ₹{Number(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Delivery Address footer */}
              {order.address && (
                <div className="order-card-footer">
                  <div className="order-delivery-address">
                    <Truck size={16} />
                    <span>
                      Shipping to: {order.address.fullName}, {order.address.street}, {order.address.city}, {order.address.state} - {order.address.pincode} (Phone: {order.address.phone})
                    </span>
                  </div>
                  <div className="order-payment-tag">
                    Paid via: {order.paymentMethod || 'Cash on Delivery'}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyOrdersPage;
