import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, CreditCard, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="footer-wrapper">
      {/* Brand Value Pillars (Shoe & Delivery guarantees) */}
      <div className="footer-pillars-section">
        <div className="container footer-pillars-grid">
          <div className="pillar-card">
            <div className="pillar-icon">
              <Truck size={24} />
            </div>
            <div>
              <h4>Free Express Delivery</h4>
              <p>On all footwear orders over ₹999 across India</p>
            </div>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <ShieldCheck size={24} />
            </div>
            <div>
              <h4>100% Authentic Footwear</h4>
              <p>Direct from verified shoe manufacturers & brands</p>
            </div>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <RotateCcw size={24} />
            </div>
            <div>
              <h4>7-Day Size Exchange</h4>
              <p>Hassle-free doorstep shoe size replacement</p>
            </div>
          </div>

          <div className="pillar-card">
            <div className="pillar-icon">
              <CreditCard size={24} />
            </div>
            <div>
              <h4>Secure INR (₹) Payments</h4>
              <p>UPI, Cards, NetBanking & Cash on Delivery</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="footer-main">
        <div className="container footer-grid">
          {/* Brand Info */}
          <div className="footer-brand-col">
            <Link to="/" className="navbar-brand">
              <div className="brand-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M2 17C6 17 9 16 12 14L18 10C20 9 22 7 23 5C23.5 4 24 4 24 5C24 7 23 9 22 11L19 15C17 18 14 20 10 20L3 20C2 20 1.5 18.5 2 17Z" fill="#c9a96e"/>
                  <path d="M4 19H21C22 19 22.5 19.5 22 20C21.5 20.5 20.5 21 19.5 21H5C3.5 21 3 20.5 3 20C3 19.5 3.5 19 4 19Z" fill="#ffffff"/>
                </svg>
              </div>
              <span className="brand-text">
                DK <span className="brand-highlight">KICKS</span>
              </span>
            </Link>
            <p className="footer-brand-desc">
              DK Kicks is India's dedicated footwear destination. Engineered for performance, street style, and all-day comfort. Every pair is crafted to elevate your daily stride.
            </p>
            <div className="currency-badge">
              <span>🇮🇳 Prices displayed in Indian Rupees (₹)</span>
            </div>
          </div>

          {/* Footwear Categories */}
          <div className="footer-col">
            <h4 className="footer-col-title">Footwear Categories</h4>
            <ul className="footer-links-list">
              <li><Link to="/collection?category=Sneakers">Sneakers</Link></li>
              <li><Link to="/collection?category=Running">Running Shoes</Link></li>
              <li><Link to="/collection?category=Sports">Sports Shoes</Link></li>
              <li><Link to="/collection?category=Casual">Casual Footwear</Link></li>
              <li><Link to="/collection?category=Formal">Formal Leather Shoes</Link></li>
              <li><Link to="/collection?category=Men's">Men's Footwear</Link></li>
              <li><Link to="/collection?category=Women's">Women's Footwear</Link></li>
              <li><Link to="/collection?category=Kids">Kids' Shoes</Link></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <h4 className="footer-col-title">Quick Navigation</h4>
            <ul className="footer-links-list">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/collection">Full Shoe Collection</Link></li>
              <li><Link to="/about">About DK Kicks</Link></li>
              <li><Link to="/contact">Contact Support</Link></li>
              <li><Link to="/my-orders">Track Orders</Link></li>
              <li><Link to="/login">User Login</Link></li>
              <li><Link to="/admin">Admin Portal</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="footer-col">
            <h4 className="footer-col-title">Store & Support</h4>
            <ul className="footer-contact-list">
              <li>
                <MapPin size={18} className="contact-icon" />
                <span>DK Kicks Tower, 100 Feet Rd, Indiranagar, Bengaluru, Karnataka 560038</span>
              </li>
              <li>
                <Phone size={18} className="contact-icon" />
                <span>+91 (080) 4567-8900 / +91 98765 43210</span>
              </li>
              <li>
                <Mail size={18} className="contact-icon" />
                <span>support@dkkicks.com</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom-bar">
        <div className="container footer-bottom-flex">
          <p>© {new Date().getFullYear()} DK KICKS Footwear Pvt. Ltd. All rights reserved.</p>
          <div className="footer-bottom-tags">
            <span>Genuine Footwear Only</span>
            <span>•</span>
            <span>INR (₹) Standard</span>
            <span>•</span>
            <span>Pan-India Delivery</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
