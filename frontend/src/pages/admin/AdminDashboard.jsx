import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { IndianRupee, Package, ShoppingCart, Users, TrendingUp, Clock, CheckCircle2, ArrowRight } from 'lucide-react';
import { fetchDashboardStatsApi, updateOrderStatusApi, getImageUrl } from '../../services/api';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  const loadStats = async () => {
    try {
      setLoading(true);
      const data = await fetchDashboardStatsApi();
      setStats(data);
    } catch (err) {
      console.error('Error fetching admin dashboard stats', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleStatusChange = async (orderId, newStatus) => {
    try {
      setUpdatingId(orderId);
      await updateOrderStatusApi(orderId, newStatus);
      await loadStats();
    } catch (err) {
      console.error('Failed to update order status', err);
    } finally {
      setUpdatingId(null);
    }
  };

  if (loading && !stats) {
    return (
      <div className="loading-spinner-box">
        <div className="spinner"></div>
        <p>Loading real MongoDB analytics...</p>
      </div>
    );
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">STORE OVERVIEW & ANALYTICS</h1>
          <p className="admin-page-subtitle">Real-time footwear performance metrics connected to MongoDB</p>
        </div>
        <Link to="/admin/products" className="btn btn-primary btn-sm">
          + Add New Footwear
        </Link>
      </div>

      {/* 4 Primary Metric Cards */}
      <div className="admin-metrics-grid">
        <div className="metric-card card">
          <div className="metric-header">
            <span className="metric-title">Total Footwear Sales</span>
            <div className="metric-icon-wrap" style={{ color: 'var(--accent-primary)' }}>
              <IndianRupee size={22} />
            </div>
          </div>
          <div className="metric-value">
            ₹{Number(stats?.totalSales || 0).toLocaleString('en-IN')}
          </div>
          <div className="metric-sub">Revenue across confirmed orders in INR</div>
        </div>

        <div className="metric-card card">
          <div className="metric-header">
            <span className="metric-title">Total Orders</span>
            <div className="metric-icon-wrap" style={{ color: 'var(--info)' }}>
              <ShoppingCart size={22} />
            </div>
          </div>
          <div className="metric-value">{stats?.totalOrders || 0}</div>
          <div className="metric-sub">
            {stats?.pendingOrders || 0} Pending • {stats?.deliveredOrders || 0} Delivered
          </div>
        </div>

        <div className="metric-card card">
          <div className="metric-header">
            <span className="metric-title">Shoe Inventory</span>
            <div className="metric-icon-wrap" style={{ color: 'var(--success)' }}>
              <Package size={22} />
            </div>
          </div>
          <div className="metric-value">{stats?.totalProducts || 0}</div>
          <div className="metric-sub">Active shoe models in catalog</div>
        </div>

        <div className="metric-card card">
          <div className="metric-header">
            <span className="metric-title">Registered Customers</span>
            <div className="metric-icon-wrap" style={{ color: '#a855f7' }}>
              <Users size={22} />
            </div>
          </div>
          <div className="metric-value">{stats?.totalUsers || 0}</div>
          <div className="metric-sub">Verified user accounts</div>
        </div>
      </div>

      {/* Category Breakdown & Recent Orders Grid */}
      <div className="admin-grid-2">
        {/* Recent Orders */}
        <div className="card">
          <div className="card-header-flex">
            <h3>Recent Footwear Orders</h3>
            <Link to="/admin/orders" className="table-header-link">
              View All <ArrowRight size={14} />
            </Link>
          </div>

          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Order ID</th>
                  <th>Customer</th>
                  <th>Total (₹)</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {stats?.recentOrders && stats.recentOrders.length > 0 ? (
                  stats.recentOrders.map((order) => (
                    <tr key={order._id}>
                      <td className="font-mono text-xs">{order._id.substring(0, 8)}...</td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.address?.fullName || order.user?.name || 'Customer'}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{order.address?.city}</div>
                      </td>
                      <td className="price-tag">₹{Number(order.totalAmount).toLocaleString('en-IN')}</td>
                      <td>
                        <span className={`badge badge-status-${order.status.toLowerCase()}`}>
                          {order.status}
                        </span>
                      </td>
                      <td>
                        <select
                          className="form-select form-select-sm"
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
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="5" className="text-center">No orders recorded yet.</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Footwear Inventory By Category */}
        <div className="card">
          <div className="card-header-flex">
            <h3>Shoe Categories Distribution</h3>
            <Link to="/admin/products" className="table-header-link">
              Manage Shoes <ArrowRight size={14} />
            </Link>
          </div>

          <div className="category-stats-list">
            {stats?.categoryBreakdown && stats.categoryBreakdown.length > 0 ? (
              stats.categoryBreakdown.map((cat) => (
                <div key={cat._id} className="category-stat-row">
                  <div className="cat-stat-info">
                    <span className="cat-stat-name">{cat._id} Shoes</span>
                    <span className="cat-stat-count">{cat.count} product{cat.count > 1 ? 's' : ''}</span>
                  </div>
                  <div className="cat-stat-bar-track">
                    <div
                      className="cat-stat-bar-fill"
                      style={{ width: `${Math.min(100, (cat.count / (stats.totalProducts || 1)) * 100)}%` }}
                    ></div>
                  </div>
                </div>
              ))
            ) : (
              <p>No category breakdown available.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
