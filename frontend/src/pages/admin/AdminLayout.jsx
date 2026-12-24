import React from 'react';
import { NavLink, Outlet, Link, useNavigate } from 'react-router-dom';
import { LayoutDashboard, Package, ShoppingCart, Users, Store, LogOut, ShieldAlert } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const AdminLayout = () => {
  const { user, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  if (!user || !isAdmin) {
    return (
      <div className="container section-padding">
        <div className="auth-card card text-center" style={{ margin: '0 auto' }}>
          <div className="auth-icon-badge" style={{ color: 'var(--danger)' }}>
            <ShieldAlert size={36} />
          </div>
          <h2>Admin Access Required</h2>
          <p>You must be logged in as an administrator to access the DK KICKS admin portal.</p>
          <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
            <Link to="/login" className="btn btn-primary">
              Login as Admin
            </Link>
            <Link to="/" className="btn btn-secondary">
              Return to Store
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-layout">
      {/* Admin Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Link to="/" className="navbar-brand">
            <div className="brand-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M2 17C6 17 9 16 12 14L18 10C20 9 22 7 23 5C23.5 4 24 4 24 5C24 7 23 9 22 11L19 15C17 18 14 20 10 20L3 20C2 20 1.5 18.5 2 17Z" fill="#c9a96e"/>
              </svg>
            </div>
            <span className="brand-text">DK <span className="brand-highlight">ADMIN</span></span>
          </Link>
        </div>

        <nav className="admin-nav">
          <NavLink
            to="/admin"
            end
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </NavLink>

          <NavLink
            to="/admin/products"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            <Package size={20} />
            <span>Footwear Products</span>
          </NavLink>

          <NavLink
            to="/admin/orders"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            <ShoppingCart size={20} />
            <span>Orders Management</span>
          </NavLink>

          <NavLink
            to="/admin/users"
            className={({ isActive }) => (isActive ? 'admin-nav-item active' : 'admin-nav-item')}
          >
            <Users size={20} />
            <span>Customer Users</span>
          </NavLink>
        </nav>

        <div className="admin-sidebar-footer">
          <Link to="/" className="admin-nav-item" style={{ color: 'var(--text-muted)' }}>
            <Store size={20} />
            <span>View Storefront</span>
          </Link>

          <button
            type="button"
            className="admin-nav-item logout-nav-item"
            onClick={() => {
              logout();
              navigate('/login');
            }}
          >
            <LogOut size={20} />
            <span>Logout ({user.name.split(' ')[0]})</span>
          </button>
        </div>
      </aside>

      {/* Admin Main Body */}
      <main className="admin-main">
        <header className="admin-header">
          <div className="admin-header-title">
            <span>DK KICKS Control Center</span>
          </div>
          <div className="admin-user-info">
            <span className="admin-badge">Admin Mode</span>
            <span className="admin-name">{user.email}</span>
          </div>
        </header>

        <div className="admin-content-area">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
