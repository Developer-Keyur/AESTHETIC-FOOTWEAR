import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, User, Lock, ArrowRight, AlertCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      setSubmitting(true);
      const user = await login(email, password);
      if (user && user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/collection');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Invalid email or password');
    } finally {
      setSubmitting(false);
    }
  };

  const fillTestAdmin = () => {
    setEmail('admin@dkkicks.com');
    setPassword('admin123');
  };

  const fillTestCustomer = () => {
    setEmail('user@dkkicks.com');
    setPassword('user123');
  };

  return (
    <div className="auth-page container section-padding">
      <div className="auth-card card">
        <div className="auth-header">
          <div className="auth-icon-badge">
            <User size={28} />
          </div>
          <h1 className="auth-title">WELCOME BACK</h1>
          <p className="auth-subtitle">Login to your DK KICKS footwear account</p>
        </div>

        {error && (
          <div className="error-alert-box">
            <AlertCircle size={18} />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label className="form-label">Email Address</label>
            <input
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="name@example.com"
            />
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <input
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
            />
          </div>

          <button
            type="submit"
            className="btn btn-primary btn-block btn-lg"
            disabled={submitting}
          >
            {submitting ? 'Authenticating...' : 'Sign In'} <ArrowRight size={18} />
          </button>
        </form>

        {/* Quick Demo Credentials Autofill */}
        <div className="demo-credentials-box">
          <div className="demo-credentials-title">Quick Test Credentials:</div>
          <div className="demo-btns-row">
            <button type="button" onClick={fillTestAdmin} className="btn-demo-pill">
              <ShieldCheck size={14} /> Fill Admin Login
            </button>
            <button type="button" onClick={fillTestCustomer} className="btn-demo-pill">
              <User size={14} /> Fill Customer Login
            </button>
          </div>
        </div>

        <div className="auth-footer">
          <span>Don't have an account? </span>
          <Link to="/register" className="auth-switch-link">
            Create an Account
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
