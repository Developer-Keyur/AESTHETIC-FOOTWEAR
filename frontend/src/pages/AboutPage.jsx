import React from 'react';
import { Link } from 'react-router-dom';
import { Award, ShieldCheck, Truck, Zap, ArrowRight } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="about-page container section-padding">
      <div className="about-header section-header">
        <span className="section-badge">Our Heritage</span>
        <h1 className="section-title">THE DK KICKS STORY</h1>
        <p className="section-subtitle">
          Founded with a single obsession: creating and curating world-class footwear tailored for high performance, everyday lifestyle, and timeless street style.
        </p>
      </div>

      <div className="about-grid">
        <div className="about-image-wrap">
          {/* STRICT RULE: SHOE IMAGE ONLY */}
          <img
            src="https://images.unsplash.com/photo-1552346154-21d32810aba3?w=800&auto=format&fit=crop&q=80"
            alt="DK Kicks Footwear Engineering"
            className="about-shoe-img"
          />
        </div>

        <div className="about-text-content">
          <h2>Engineered For Every Stride</h2>
          <p>
            At DK KICKS, footwear is more than just accessories—it is the foundation of human movement. Every sneaker, running shoe, and formal Oxford in our collection undergoes rigorous quality inspection for cushion rebound, heel lockdown, and long-term durability.
          </p>
          <p>
            Whether you are hitting the gym floor, training for a half-marathon, or elevating your boardroom presence, DK KICKS delivers premium footwear at transparent Indian Rupee (₹) pricing.
          </p>

          <div className="about-values-list">
            <div className="about-value-item">
              <Award className="val-icon" />
              <div>
                <h4>Premium Materials</h4>
                <p>Full-grain leathers, responsive EVA midsoles, and breathable engineered mesh.</p>
              </div>
            </div>

            <div className="about-value-item">
              <ShieldCheck className="val-icon" />
              <div>
                <h4>100% Authentic Verification</h4>
                <p>Guaranteed genuine footwear with strict authenticity checks.</p>
              </div>
            </div>

            <div className="about-value-item">
              <Truck className="val-icon" />
              <div>
                <h4>Pan-India Express Dispatch</h4>
                <p>Shipped directly from our Bengaluru central warehouse within 24 hours.</p>
              </div>
            </div>
          </div>

          <div className="about-cta-row">
            <Link to="/collection" className="btn btn-primary btn-lg">
              Explore The Footwear Collection <ArrowRight size={18} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
