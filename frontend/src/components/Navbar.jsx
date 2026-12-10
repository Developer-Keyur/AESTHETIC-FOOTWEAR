import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, ShieldCheck, Menu, X, Search, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, isAdmin, logout } = useAuth();
  const { cartCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/collection?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="navbar-wrapper">
      {/* Top promotional announcement */}
      <div className="navbar-top-banner">
        <span>⚡ FREE EXPRESS DELIVERY ON ALL FOOTWEAR ORDERS ABOVE ₹999 | 100% GENUINE KICKS</span>
      </div>

      <nav className="navbar container">
        {/* Brand Logo */}
        <Link to="/" className="navbar-brand">
          <div className="brand-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2 17C6 17 9 16 12 14L18 10C20 9 22 7 23 5C23.5 4 24 4 24 5C24 7 23 9 22 11L19 15C17 18 14 20 10 20L3 20C2 20 1.5 18.5 2 17Z" fill="#ff4d00"/>
              <path d="M4 19H21C22 19 22.5 19.5 22 20C21.5 20.5 20.5 21 19.5 21H5C3.5 21 3 20.5 3 20C3 19.5 3.5 19 4 19Z" fill="#ffffff"/>
            </svg>
          </div>
          <span className="brand-text">
            DK <span className="brand-highlight">KICKS</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="nav-links">
          <NavLink to="/" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Home
          </NavLink>
          <NavLink to="/collection" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Collection
          </NavLink>
          <NavLink to="/about" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            About
          </NavLink>
          <NavLink to="/contact" className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}>
            Contact
          </NavLink>
        </div>

        {/* Action Controls */}
        <div className="nav-actions">
          {/* Search Toggle */}
          <button
            type="button"
            className="action-icon-btn"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Search Shoes"
          >
            <Search size={20} />
          </button>

          {/* Admin Panel Quick Access */}
          {isAdmin && (
            <Link to="/admin" className="admin-badge-btn" title="Admin Dashboard">
              <ShieldCheck size={16} />
              <span>Admin</span>
            </Link>
          )}

          {/* User Profile / Auth */}
          {user ? (
            <div className="user-dropdown-container">
              <Link to="/my-orders" className="user-profile-btn" title="My Footwear Orders">
                <User size={18} />
                <span className="user-name-label">{user.name.split(' ')[0]}</span>
              </Link>
              <button
                type="button"
                onClick={logout}
                className="action-icon-btn logout-btn"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-secondary btn-sm login-nav-btn">
              <User size={16} />
              <span>Login</span>
            </Link>
          )}

          {/* Cart Icon */}
          <Link to="/cart" className="cart-btn" aria-label="Shopping Cart">
            <ShoppingBag size={22} />
            {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            className="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="navbar-search-bar">
          <div className="container">
            <form onSubmit={handleSearch} className="search-form">
              <Search size={20} className="search-input-icon" />
              <input
                type="text"
                placeholder="Search sneakers, running shoes, sports kicks, formal shoes..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                autoFocus
              />
              <button type="submit" className="btn btn-primary btn-sm">
                Search
              </button>
              <button
                type="button"
                className="close-search-btn"
                onClick={() => setSearchOpen(false)}
              >
                <X size={20} />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="mobile-drawer-links">
            <NavLink
              to="/"
              className={({ isActive }) => (isActive ? 'mobile-nav-link active' : 'mobile-nav-link')}
              onClick={() => setMobileMenuOpen(false)}
            >
              Home
            </NavLink>
            <NavLink
              to="/collection"
              className={({ isActive }) => (isActive ? 'mobile-nav-link active' : 'mobile-nav-link')}
              onClick={() => setMobileMenuOpen(false)}
            >
              Collection
            </NavLink>
            <NavLink
              to="/about"
              className={({ isActive }) => (isActive ? 'mobile-nav-link active' : 'mobile-nav-link')}
              onClick={() => setMobileMenuOpen(false)}
            >
              About
            </NavLink>
            <NavLink
              to="/contact"
              className={({ isActive }) => (isActive ? 'mobile-nav-link active' : 'mobile-nav-link')}
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
            </NavLink>

            {user ? (
              <>
                <NavLink
                  to="/my-orders"
                  className="mobile-nav-link"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  My Footwear Orders
                </NavLink>
                {isAdmin && (
                  <NavLink
                    to="/admin"
                    className="mobile-nav-link admin-link"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    Admin Portal
                  </NavLink>
                )}
                <button
                  type="button"
                  className="mobile-logout-btn"
                  onClick={() => {
                    logout();
                    setMobileMenuOpen(false);
                  }}
                >
                  <LogOut size={18} /> Logout ({user.name})
                </button>
              </>
            ) : (
              <NavLink
                to="/login"
                className="mobile-nav-link login-highlight"
                onClick={() => setMobileMenuOpen(false)}
              >
                Login / Register
              </NavLink>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
