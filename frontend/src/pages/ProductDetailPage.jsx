import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Zap, ShieldCheck, Truck, RotateCcw, Check } from 'lucide-react';
import { fetchProductById, fetchProducts, getImageUrl } from '../services/api';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    const loadDetails = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
        if (data && data.sizes && data.sizes.length > 0) {
          setSelectedSize(data.sizes[0]);
        } else {
          setSelectedSize('UK 8');
        }

        // Fetch related footwear in the same category
        if (data && data.category) {
          const all = await fetchProducts({ category: data.category });
          setRelatedProducts(all.filter((p) => (p._id || p.id) !== id).slice(0, 4));
        }
      } catch (err) {
        console.error('Error fetching product details', err);
      } finally {
        setLoading(false);
      }
    };
    loadDetails();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(product, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addToCart(product, selectedSize, quantity);
    navigate('/cart');
  };

  if (loading) {
    return (
      <div className="container section-padding">
        <div className="loading-spinner-box">
          <div className="spinner"></div>
          <p>Loading footwear details...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container section-padding">
        <div className="empty-state-card">
          <div className="empty-icon">👟</div>
          <h2>Footwear Not Found</h2>
          <p>The shoe product you are looking for is no longer available.</p>
          <Link to="/collection" className="btn btn-primary">
            Back to Shoe Collection
          </Link>
        </div>
      </div>
    );
  }

  const imageSrc = getImageUrl(product.image);

  return (
    <div className="product-detail-page container section-padding">
      {/* Back Navigation */}
      <div className="detail-breadcrumbs">
        <Link to="/collection" className="breadcrumb-back-link">
          <ArrowLeft size={16} /> Back to Collection
        </Link>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-cat">{product.category}</span>
        <span className="breadcrumb-separator">/</span>
        <span className="breadcrumb-current">{product.name}</span>
      </div>

      <div className="product-detail-layout">
        {/* ============================================================
            🚨 STRICT REQUIREMENT: EXACTLY ONE LARGE MAIN SHOE IMAGE
            No 4 images on side, no thumbnails, no gallery.
            ============================================================ */}
        <div className="product-detail-single-image-wrapper">
          <img
            src={imageSrc}
            alt={product.name}
            className="product-detail-main-shoe-image"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
            }}
          />
          {product.discount > 0 && (
            <div className="detail-discount-pill">
              {product.discount}% OFF
            </div>
          )}
        </div>

        {/* Product Details & Actions */}
        <div className="product-detail-info-col">
          <div className="detail-category-label">{product.category} Footwear</div>
          <h1 className="detail-title">{product.name}</h1>

          {/* Pricing in ₹ Indian Rupees */}
          <div className="detail-price-box">
            <span className="detail-price-current">
              ₹{Number(product.price).toLocaleString('en-IN')}
            </span>
            {product.originalPrice > product.price && (
              <span className="detail-price-original">
                ₹{Number(product.originalPrice).toLocaleString('en-IN')}
              </span>
            )}
            <span className="detail-tax-inclusive">Inclusive of all taxes in INR</span>
          </div>

          {/* Description */}
          <div className="detail-description-box">
            <p>{product.description}</p>
          </div>

          {/* Size Selector */}
          <div className="detail-sizes-section">
            <div className="detail-sizes-header">
              <label className="detail-section-label">Select Shoe Size (India / UK):</label>
              <span className="detail-size-guide-text">Standard Footwear Fit</span>
            </div>

            <div className="detail-sizes-grid">
              {(product.sizes && product.sizes.length > 0
                ? product.sizes
                : ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11']
              ).map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    className={`size-select-btn ${isSelected ? 'active' : ''}`}
                    onClick={() => setSelectedSize(size)}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity and Stock */}
          <div className="detail-quantity-section">
            <label className="detail-section-label">Quantity:</label>
            <div className="quantity-counter">
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              >
                -
              </button>
              <span className="qty-value">{quantity}</span>
              <button
                type="button"
                className="qty-btn"
                onClick={() => setQuantity((q) => Math.min(product.stock || 20, q + 1))}
              >
                +
              </button>
            </div>
            <div className="stock-status-text">
              {product.stock > 0 ? (
                <span className="in-stock">
                  <Check size={14} /> In Stock ({product.stock} pairs left)
                </span>
              ) : (
                <span className="out-of-stock">Temporarily Out of Stock</span>
              )}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="detail-actions-group">
            <button
              type="button"
              className="btn btn-primary btn-lg btn-block"
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
            >
              <ShoppingBag size={20} />
              <span>Add to Cart</span>
            </button>

            <button
              type="button"
              className="btn btn-secondary btn-lg btn-block buy-now-btn"
              onClick={handleBuyNow}
              disabled={product.stock <= 0}
            >
              <Zap size={20} />
              <span>Buy Now</span>
            </button>
          </div>

          {/* Trust Guarantees */}
          <div className="detail-perks-list">
            <div className="perk-item">
              <Truck size={18} className="perk-icon" />
              <span>Free Express Delivery for orders over ₹999</span>
            </div>
            <div className="perk-item">
              <ShieldCheck size={18} className="perk-icon" />
              <span>100% Genuine Footwear Assurance</span>
            </div>
            <div className="perk-item">
              <RotateCcw size={18} className="perk-icon" />
              <span>7-Day Easy Doorstep Shoe Size Exchange</span>
            </div>
          </div>
        </div>
      </div>

      {/* Related Footwear */}
      {relatedProducts.length > 0 && (
        <div className="detail-related-section">
          <div className="section-header" style={{ textAlign: 'left', marginBottom: '2rem' }}>
            <span className="section-badge">More in {product.category}</span>
            <h2 className="section-title">YOU MIGHT ALSO LIKE</h2>
          </div>
          <div className="products-grid">
            {relatedProducts.map((p) => (
              <ProductCard key={p._id || p.id} product={p} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
