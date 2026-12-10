import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, TrendingUp, Zap, ChevronRight, CheckCircle } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';

const categories = [
  {
    name: 'Sneakers',
    image: 'https://images.unsplash.com/photo-1552346154-21d32810aba3?w=600&auto=format&fit=crop&q=80',
    desc: 'Street Style & Retro Silhouettes',
  },
  {
    name: 'Running',
    image: 'https://images.unsplash.com/photo-1584735935682-2f2b69dff9d2?w=600&auto=format&fit=crop&q=80',
    desc: 'Cushioned Marathon & Road Runners',
  },
  {
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&auto=format&fit=crop&q=80',
    desc: 'Gym, Turf & Court High Grip',
  },
  {
    name: 'Casual',
    image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=600&auto=format&fit=crop&q=80',
    desc: 'Daily Slip-Ons & Canvas Kicks',
  },
  {
    name: 'Formal',
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600&auto=format&fit=crop&q=80',
    desc: 'Artisan Oxford & Leather Dress Shoes',
  },
  {
    name: "Men's",
    image: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?w=600&auto=format&fit=crop&q=80',
    desc: 'Modern Athletic & Lifestyle Kicks',
  },
  {
    name: "Women's",
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&auto=format&fit=crop&q=80',
    desc: 'Lightweight & Pastel Performance',
  },
  {
    name: 'Kids',
    image: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?w=600&auto=format&fit=crop&q=80',
    desc: 'Durable & Flexible Kids Footwear',
  },
];

const HomePage = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [newArrivals, setNewArrivals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        if (data && data.length > 0) {
          const feat = data.filter((p) => p.featured);
          setFeaturedProducts(feat.length > 0 ? feat : data.slice(0, 4));
          setNewArrivals(data.slice(0, 8));
        }
      } catch (err) {
        console.error('Error fetching home products', err);
      } finally {
        setLoading(false);
      }
    };
    loadProducts();
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
    }
  };

  return (
    <div className="home-page">
      {/* 1. HERO SECTION - SHOES ONLY */}
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>DK KICKS 2026 DROP</span>
            </div>
            <h1 className="hero-title">
              STEP INTO <span className="text-highlight">GREATNESS</span>
            </h1>
            <p className="hero-description">
              Experience maximum cushioning, responsive speed, and iconic street design. Engineered footwear built for runners, sneaker enthusiasts, and everyday comfort.
            </p>

            <div className="hero-price-highlight">
              <div className="hero-price-label">Footwear Starting At</div>
              <div className="hero-price-val">₹1,299 <span className="hero-price-sub">INR</span></div>
            </div>

            <div className="hero-actions">
              <Link to="/collection" className="btn btn-primary btn-lg">
                <span>Shop Collection</span>
                <ArrowRight size={18} />
              </Link>
              <Link to="/collection?category=Sneakers" className="btn btn-secondary btn-lg">
                <span>Explore Sneakers</span>
              </Link>
            </div>

            <div className="hero-stats">
              <div className="hero-stat-item">
                <span className="stat-num">50K+</span>
                <span className="stat-label">Footwear Pairs Sold</span>
              </div>
              <div className="stat-divider"></div>
              <div className="hero-stat-item">
                <span className="stat-num">100%</span>
                <span className="stat-label">Authentic Shoes</span>
              </div>
              <div className="stat-divider"></div>
              <div className="hero-stat-item">
                <span className="stat-num">₹0</span>
                <span className="stat-label">Free Delivery &gt; ₹999</span>
              </div>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-image-card">
              {/* STRICT RULE: ONLY A SHOE / FOOTWEAR PROMOTIONAL IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1000&auto=format&fit=crop&q=80"
                alt="DK Kicks Performance Running Shoe"
                className="hero-shoe-img"
              />
              <div className="hero-shoe-tag">
                <div className="shoe-tag-name">DK Air Velocity Pro</div>
                <div className="shoe-tag-price">₹3,499 <span className="tag-orig">₹4,999</span></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CATEGORIES SECTION */}
      <section className="section-padding categories-section">
        <div className="container">
          <div className="section-header">
            <span className="section-badge">Footwear Categories</span>
            <h2 className="section-title">FIND YOUR PERFECT FIT</h2>
            <p className="section-subtitle">
              From responsive track runners to formal handcrafted leather shoes, discover footwear curated for every occasion.
            </p>
          </div>

          <div className="categories-grid">
            {categories.map((cat) => (
              <Link
                key={cat.name}
                to={`/collection?category=${encodeURIComponent(cat.name)}`}
                className="category-card"
              >
                <div className="category-image-wrapper">
                  {/* SHOE IMAGE ONLY */}
                  <img src={cat.image} alt={`${cat.name} shoes`} className="category-image" />
                  <div className="category-overlay"></div>
                </div>
                <div className="category-content">
                  <h3 className="category-name">{cat.name}</h3>
                  <p className="category-desc">{cat.desc}</p>
                  <span className="category-link-text">
                    Shop Now <ChevronRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 3. FEATURED SHOES SECTION */}
      <section className="section-padding featured-section">
        <div className="container">
          <div className="featured-section-top">
            <div>
              <span className="section-badge">Top Picks</span>
              <h2 className="section-title">FEATURED FOOTWEAR</h2>
            </div>
            <Link to="/collection" className="btn btn-secondary btn-sm">
              <span>View All Footwear</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-spinner-box">
              <div className="spinner"></div>
              <p>Loading featured kicks...</p>
            </div>
          ) : (
            <div className="products-grid">
              {featuredProducts.map((product) => (
                <ProductCard key={product._id || product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. SHOE PROMOTIONAL BANNER SECTION */}
      <section className="promo-banner-section">
        <div className="container">
          <div className="promo-banner-card">
            <div className="promo-content">
              <span className="promo-badge">
                <Zap size={14} /> SPECIAL FOOTWEAR RELEASE
              </span>
              <h2 className="promo-title">DK AIR VELOCITY PRO</h2>
              <p className="promo-text">
                Featuring reactive nitrogen-infused cushioning and ultra-breathable carbon weave. Built for maximum speed, daily durability, and unmatched street presence.
              </p>
              <div className="promo-pricing">
                <span className="promo-price">₹3,499</span>
                <span className="promo-original">₹4,999</span>
                <span className="badge badge-discount">30% OFF</span>
              </div>
              <div className="promo-actions">
                <Link to="/collection?category=Running" className="btn btn-primary btn-lg">
                  <span>Explore Running Shoes</span>
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            <div className="promo-image-wrap">
              {/* SHOE PROMOTIONAL IMAGE ONLY */}
              <img
                src="https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80"
                alt="DK Pure Boost Trainer Footwear"
                className="promo-shoe-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. LATEST FOOTWEAR ARRIVALS */}
      <section className="section-padding new-arrivals-section">
        <div className="container">
          <div className="featured-section-top">
            <div>
              <span className="section-badge">Fresh Drops</span>
              <h2 className="section-title">LATEST SHOE ARRIVALS</h2>
            </div>
            <Link to="/collection?sort=newest" className="btn btn-secondary btn-sm">
              <span>See Newest First</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="loading-spinner-box">
              <div className="spinner"></div>
              <p>Loading latest shoes...</p>
            </div>
          ) : (
            <div className="products-grid">
              {newArrivals.map((product) => (
                <ProductCard key={product._id || product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. NEWSLETTER / SNEAKERHEAD CLUB */}
      <section className="newsletter-section">
        <div className="container">
          <div className="newsletter-card">
            <span className="section-badge">Footwear Alerts</span>
            <h2 className="newsletter-title">JOIN THE DK KICKS SNEAKER CLUB</h2>
            <p className="newsletter-subtitle">
              Get notified first on limited edition footwear drops, seasonal sales, and member-only ₹ INR discounts.
            </p>

            {subscribed ? (
              <div className="subscribed-success-msg">
                <CheckCircle size={22} className="success-icon" />
                <span>Thank you! You are subscribed to DK Kicks footwear drops.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="newsletter-form">
                <input
                  type="email"
                  placeholder="Enter your email for shoe drop alerts..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  required
                  className="newsletter-input"
                />
                <button type="submit" className="btn btn-primary">
                  Subscribe
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
