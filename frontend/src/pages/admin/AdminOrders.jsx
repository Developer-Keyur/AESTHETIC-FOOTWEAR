import React, { useState, useEffect } from 'react';
import { Search, Filter, ShoppingBag, Truck, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { fetchAllOrdersApi, updateOrderStatusApi, getImageUrl } from '../../services/api';

const AdminOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const data = await fetchAllOrdersApi();
      setOrders(data);
    } catch (err) {
      console.error('Error fetching admin orders', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      await updateOrderStatusApi(orderId, newStatus);
      await loadOrders();
    } catch (err) {
      console.error('Failed to update status', err);
      alert('Error updating order status');
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredOrders = orders.filter((order) => {
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesSearch =
      !search ||
      order._id?.toLowerCase().includes(search.toLowerCase()) ||
      order.address?.fullName?.toLowerCase().includes(search.toLowerCase()) ||
      order.address?.phone?.includes(search);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="admin-orders-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">FOOTWEAR ORDERS MANAGEMENT</h1>
          <p className="admin-page-subtitle">Track, fulfill, and update dispatch status for all customer purchases</p>
        </div>
        <button type="button" onClick={loadOrders} className="btn btn-secondary btn-sm">
          Refresh Orders
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-filter-bar card">
        <div className="admin-search-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search by Order ID, customer name, phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="admin-cat-filter">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-select"
          >
            <option value="All">All Statuses</option>
            <option value="Pending">Pending</option>
            <option value="Confirmed">Confirmed</option>
            <option value="Shipped">Shipped</option>
            <option value="Delivered">Delivered</option>
            <option value="Cancelled">Cancelled</option>
          </select>
        </div>
      </div>

      {/* Orders List */}
      <div className="admin-orders-container">
        {loading ? (
          <div className="loading-spinner-box">
            <div className="spinner"></div>
            <p>Loading orders from database...</p>
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="empty-state-card card">
            <p>No orders found matching your search.</p>
          </div>
        ) : (
          filteredOrders.map((order) => (
            <div key={order._id} className="admin-order-item-card card">
              <div className="admin-order-card-header">
                <div className="order-main-meta">
                  <div className="order-id-block">
                    <span className="meta-label">ORDER ID</span>
                    <span className="font-mono font-bold text-sm">{order._id}</span>
                  </div>
                  <div className="order-date-block">
                    <span className="meta-label">DATE & TIME</span>
                    <span>{new Date(order.createdAt || order.orderDate).toLocaleString('en-IN')}</span>
                  </div>
                  <div className="order-customer-block">
                    <span className="meta-label">CUSTOMER</span>
                    <strong>{order.address?.fullName || order.user?.name}</strong>
                    <span className="text-muted text-xs"> ({order.address?.phone || order.user?.email})</span>
                  </div>
                </div>

                <div className="order-status-controller">
                  <span className="meta-label">CHANGE STATUS:</span>
                  <select
                    className={`form-select order-status-select badge-status-${order.status.toLowerCase()}`}
                    value={order.status}
                    disabled={updatingId === order._id}
                    onChange={(e) => handleStatusChange(order._id, e.target.value)}
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Shipped">Shipped</option>
                    <option value="Delivered">Delivered</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {/* Shoes in Order */}
              <div className="admin-order-items-grid">
                {order.products.map((item, idx) => {
                  const imageSrc = getImageUrl(item.image);
                  return (
                    <div key={idx} className="admin-order-item-mini">
                      <img
                        src={imageSrc}
                        alt={item.name}
                        className="admin-order-shoe-thumb"
                        onError={(e) => {
                          e.target.onerror = null;
                          e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
                        }}
                      />
                      <div className="item-meta-text">
                        <div className="item-name-str">{item.name}</div>
                        <div className="item-sub-str">
                          Size: <strong>{item.size}</strong> | Qty: <strong>{item.quantity}</strong>
                        </div>
                        <div className="item-price-str">
                          ₹{Number(item.price * item.quantity).toLocaleString('en-IN')}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Shipping Address and Summary bar */}
              <div className="admin-order-address-bar">
                <div className="address-snippet">
                  <Truck size={16} />
                  <span>
                    <strong>Ship To:</strong> {order.address?.street}, {order.address?.city}, {order.address?.state} - {order.address?.pincode}
                  </span>
                </div>
                <div className="order-total-block">
                  <span className="total-label">Total Amount:</span>
                  <span className="total-amount-val">
                    ₹{Number(order.totalAmount).toLocaleString('en-IN')}
                  </span>
                  <span className="payment-method-pill">{order.paymentMethod || 'COD'}</span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminOrders;
