import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, SlidersHorizontal, RotateCcw } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { fetchProducts } from '../services/api';

const categoriesList = [
  'All Shoes',
  'Sneakers',
  'Running',
  'Sports',
  'Casual',
  'Formal',
  "Men's",
  "Women's",
  'Kids',
];

const CollectionPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters state from URL or default
  const selectedCategory = searchParams.get('category') || 'All Shoes';
  const searchQuery = searchParams.get('search') || '';
  const sortOption = searchParams.get('sort') || 'newest';

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    setLocalSearch(searchQuery);
  }, [searchQuery]);

  useEffect(() => {
    const loadFilteredProducts = async () => {
      try {
        setLoading(true);
        const params = {};
        if (selectedCategory && selectedCategory !== 'All Shoes') {
          params.category = selectedCategory;
        }
        if (searchQuery) {
          params.search = searchQuery;
        }
        if (sortOption) {
          params.sort = sortOption;
        }
        const data = await fetchProducts(params);
        setProducts(data);
      } catch (err) {
        console.error('Failed to fetch collection', err);
      } finally {
        setLoading(false);
      }
    };
    loadFilteredProducts();
  }, [selectedCategory, searchQuery, sortOption]);

  const handleCategoryChange = (cat) => {
    const nextParams = new URLSearchParams(searchParams);
    if (cat === 'All Shoes') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', cat);
    }
    setSearchParams(nextParams);
  };

  const handleSortChange = (e) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('sort', e.target.value);
    setSearchParams(nextParams);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    if (localSearch.trim()) {
      nextParams.set('search', localSearch.trim());
    } else {
      nextParams.delete('search');
    }
    setSearchParams(nextParams);
  };

  const resetFilters = () => {
    setLocalSearch('');
    setSearchParams({});
  };

  return (
    <div className="collection-page container section-padding">
      {/* Page Header */}
      <div className="collection-header">
        <div>
          <span className="section-badge">Footwear Catalogue</span>
          <h1 className="section-title">FOOTWEAR COLLECTION</h1>
          <p className="section-subtitle">
            Explore authentic sneakers, performance runners, and formal shoes in Indian Rupees (₹).
          </p>
        </div>
      </div>

      {/* Control Bar: Search, Category Pills, Sort */}
      <div className="collection-controls-bar">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="collection-search-form">
          <Search size={18} className="collection-search-icon" />
          <input
            type="text"
            placeholder="Search by shoe name, model or style..."
            value={localSearch}
            onChange={(e) => setLocalSearch(e.target.value)}
            className="collection-search-input"
          />
          <button type="submit" className="btn btn-primary btn-sm">
            Search
          </button>
        </form>

        {/* Sort dropdown */}
        <div className="collection-sort-wrap">
          <label htmlFor="sort-select" className="sort-label">
            <SlidersHorizontal size={16} /> Sort by:
          </label>
          <select
            id="sort-select"
            value={sortOption}
            onChange={handleSortChange}
            className="form-select collection-sort-select"
          >
            <option value="newest">Newest Arrivals</option>
            <option value="price-low">Price: Low to High (₹)</option>
            <option value="price-high">Price: High to Low (₹)</option>
            <option value="name-asc">Name: A to Z</option>
          </select>
        </div>
      </div>

      {/* Category Pills Filter */}
      <div className="category-pills-scroll">
        {categoriesList.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              className={`category-pill ${isActive ? 'active' : ''}`}
              onClick={() => handleCategoryChange(cat)}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Active Filter Tags Bar */}
      {(selectedCategory !== 'All Shoes' || searchQuery) && (
        <div className="active-filters-bar">
          <span className="active-filters-label">Active Filters:</span>
          {selectedCategory !== 'All Shoes' && (
            <span className="filter-tag">
              Category: {selectedCategory}
              <button
                type="button"
                onClick={() => handleCategoryChange('All Shoes')}
                className="remove-tag-btn"
              >
                ×
              </button>
            </span>
          )}
          {searchQuery && (
            <span className="filter-tag">
              Keyword: "{searchQuery}"
              <button
                type="button"
                onClick={() => {
                  const p = new URLSearchParams(searchParams);
                  p.delete('search');
                  setSearchParams(p);
                }}
                className="remove-tag-btn"
              >
                ×
              </button>
            </span>
          )}
          <button type="button" onClick={resetFilters} className="btn-reset-filters">
            <RotateCcw size={14} /> Reset All
          </button>
        </div>
      )}

      {/* Products Grid or Empty State */}
      <div className="collection-content">
        {loading ? (
          <div className="loading-spinner-box">
            <div className="spinner"></div>
            <p>Filtering footwear catalog...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="empty-state-card">
            <div className="empty-icon">👟</div>
            <h3>No Footwear Found</h3>
            <p>We couldn't find any shoe matches with your current filter criteria.</p>
            <button type="button" onClick={resetFilters} className="btn btn-primary btn-sm">
              View All Shoes
            </button>
          </div>
        ) : (
          <>
            <div className="collection-count-info">
              Showing <strong>{products.length}</strong> footwear product{products.length === 1 ? '' : 's'}
            </div>
            <div className="products-grid">
              {products.map((product) => (
                <ProductCard key={product._id || product.id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CollectionPage;
