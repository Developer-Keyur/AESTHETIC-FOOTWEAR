import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { getImageUrl } from '../services/api';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first available size or UK 8
    const defaultSize = product.sizes && product.sizes.length > 0 ? product.sizes[0] : 'UK 8';
    addToCart(product, defaultSize, 1);
  };

  const imageSrc = getImageUrl(product.image);

  return (
    <div className="product-card">
      <Link to={`/product/${product._id || product.id}`} className="product-card-image-wrap">
        {/* EXACTLY ONE SHOE IMAGE */}
        <img
          src={imageSrc}
          alt={product.name}
          className="product-card-image"
          loading="lazy"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
          }}
        />

        {/* Category Badge & Discount Badge */}
        <div className="card-badge-container">
          <span className="card-category-badge">{product.category}</span>
          {product.discount > 0 && (
            <span className="badge badge-discount">{product.discount}% OFF</span>
          )}
        </div>

        <div className="product-card-overlay-actions">
          <button
            type="button"
            className="card-quick-add-btn"
            onClick={handleQuickAdd}
            title="Quick Add to Cart"
          >
            <ShoppingBag size={18} />
            <span>Add to Cart</span>
          </button>
        </div>
      </Link>

      <div className="product-card-info">
        <div className="product-category-sub">{product.category} Footwear</div>
        <h3 className="product-card-title">
          <Link to={`/product/${product._id || product.id}`}>{product.name}</Link>
        </h3>

        <div className="product-card-price-row">
          <div className="price-container">
            <span className="price-tag">₹{Number(product.price).toLocaleString('en-IN')}</span>
            {product.originalPrice > product.price && (
              <span className="price-original">
                ₹{Number(product.originalPrice).toLocaleString('en-IN')}
              </span>
            )}
          </div>
          <Link
            to={`/product/${product._id || product.id}`}
            className="view-details-link"
            title="View Shoe Details"
          >
            <Eye size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
