import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Search, Upload, X, Check, Image as ImageIcon, Eye } from 'lucide-react';
import { fetchProducts, createProductApi, updateProductApi, deleteProductApi, getImageUrl } from '../../services/api';

const categoriesList = ['Sneakers', 'Running', 'Sports', 'Casual', 'Formal', "Men's", "Women's", 'Kids'];
const standardSizes = ['UK 6', 'UK 7', 'UK 8', 'UK 9', 'UK 10', 'UK 11'];

const AdminProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    category: 'Sneakers',
    description: '',
    price: '',
    originalPrice: '',
    sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
    stock: 20,
    featured: false,
    image: '',
  });
  const [selectedFile, setSelectedFile] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  const loadProducts = async () => {
    try {
      setLoading(true);
      const data = await fetchProducts();
      setProducts(data);
    } catch (err) {
      console.error('Error fetching admin products', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const openAddModal = () => {
    setEditingProduct(null);
    setFormData({
      name: '',
      category: 'Sneakers',
      description: 'Premium quality footwear engineered for high durability, cushion comfort, and traction.',
      price: '',
      originalPrice: '',
      sizes: ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      stock: 20,
      featured: false,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
    });
    setSelectedFile(null);
    setImagePreview('https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80');
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const openEditModal = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      category: product.category,
      description: product.description,
      price: product.price,
      originalPrice: product.originalPrice || product.price,
      sizes: product.sizes || ['UK 7', 'UK 8', 'UK 9', 'UK 10'],
      stock: product.stock,
      featured: !!product.featured,
      image: product.image,
    });
    setSelectedFile(null);
    setImagePreview(getImageUrl(product.image));
    setErrorMsg('');
    setIsModalOpen(true);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setSelectedFile(file);
      setImagePreview(URL.createObjectURL(file));
    }
  };

  const toggleSize = (size) => {
    setFormData((prev) => {
      const exists = prev.sizes.includes(size);
      return {
        ...prev,
        sizes: exists ? prev.sizes.filter((s) => s !== size) : [...prev.sizes, size],
      };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMsg('');

    if (!formData.name || !formData.price || !formData.category) {
      setErrorMsg('Please fill in product name, price in ₹, and category.');
      return;
    }

    if (!selectedFile && !formData.image) {
      setErrorMsg('Please upload ONE main shoe image or provide an image URL.');
      return;
    }

    try {
      setSubmitting(true);

      const data = new FormData();
      data.append('name', formData.name);
      data.append('category', formData.category);
      data.append('description', formData.description);
      data.append('price', formData.price);
      data.append('originalPrice', formData.originalPrice || formData.price);
      data.append('sizes', JSON.stringify(formData.sizes));
      data.append('stock', formData.stock);
      data.append('featured', formData.featured);

      if (selectedFile) {
        data.append('image', selectedFile);
      } else if (formData.image) {
        data.append('image', formData.image);
      }

      if (editingProduct) {
        await updateProductApi(editingProduct._id || editingProduct.id, data);
      } else {
        await createProductApi(data);
      }

      setIsModalOpen(false);
      await loadProducts();
    } catch (err) {
      console.error('Failed to save shoe product', err);
      setErrorMsg(err.response?.data?.message || 'Error saving footwear product.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this footwear product?')) {
      try {
        await deleteProductApi(id);
        await loadProducts();
      } catch (err) {
        console.error('Failed to delete product', err);
        alert('Error deleting product');
      }
    }
  };

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch =
      !search ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.category.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="admin-products-page">
      <div className="admin-page-header">
        <div>
          <h1 className="admin-page-title">FOOTWEAR PRODUCTS INVENTORY</h1>
          <p className="admin-page-subtitle">Manage shoe catalogue, ₹ prices, stock, and single shoe image</p>
        </div>
        <button type="button" onClick={openAddModal} className="btn btn-primary">
          <Plus size={18} /> Add New Shoe
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="admin-filter-bar card">
        <div className="admin-search-wrap">
          <Search size={18} className="search-icon" />
          <input
            type="text"
            placeholder="Search shoes by name, model, style..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="form-input"
          />
        </div>

        <div className="admin-cat-filter">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="form-select"
          >
            <option value="All">All Categories</option>
            {categoriesList.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Products Table */}
      <div className="card">
        {loading ? (
          <div className="loading-spinner-box">
            <div className="spinner"></div>
            <p>Loading products from MongoDB...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="empty-state-card">
            <p>No footwear products found matching your filter.</p>
          </div>
        ) : (
          <div className="table-responsive">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Shoe Image</th>
                  <th>Product Name</th>
                  <th>Category</th>
                  <th>Price (₹)</th>
                  <th>Discount</th>
                  <th>Stock</th>
                  <th>Featured</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredProducts.map((p) => {
                  const imageSrc = getImageUrl(p.image);
                  return (
                    <tr key={p._id || p.id}>
                      <td>
                        {/* Single Shoe Image Preview */}
                        <img
                          src={imageSrc}
                          alt={p.name}
                          className="table-thumb-img"
                          onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80';
                          }}
                        />
                      </td>
                      <td>
                        <strong>{p.name}</strong>
                      </td>
                      <td>
                        <span className="card-category-badge">{p.category}</span>
                      </td>
                      <td className="price-tag">₹{Number(p.price).toLocaleString('en-IN')}</td>
                      <td>{p.discount > 0 ? <span className="badge badge-discount">{p.discount}% OFF</span> : '-'}</td>
                      <td>
                        <span className={p.stock < 10 ? 'stock-low' : 'stock-ok'}>{p.stock} pairs</span>
                      </td>
                      <td>
                        {p.featured ? (
                          <span className="badge" style={{ backgroundColor: 'rgba(201, 169, 110, 0.16)', color: 'var(--accent-light)', border: '1px solid var(--border-accent)' }}>
                            Featured
                          </span>
                        ) : (
                          'No'
                        )}
                      </td>
                      <td>
                        <div className="table-actions-flex">
                          <button
                            type="button"
                            onClick={() => openEditModal(p)}
                            className="btn-icon-action"
                            title="Edit Product"
                          >
                            <Edit2 size={16} />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(p._id || p.id)}
                            className="btn-icon-action delete-action"
                            title="Delete Product"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{editingProduct ? 'Edit Footwear Product' : 'Add New Shoe Product'}</h3>
              <button
                type="button"
                className="close-search-btn"
                onClick={() => setIsModalOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div className="modal-body">
                {errorMsg && <div className="error-alert-box">{errorMsg}</div>}

                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input
                    type="text"
                    className="form-input"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. DK Air Velocity Pro"
                  />
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select
                      className="form-select"
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    >
                      {categoriesList.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Stock Units *</label>
                    <input
                      type="number"
                      className="form-input"
                      required
                      min="0"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                    />
                  </div>
                </div>

                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Selling Price (₹ INR) *</label>
                    <input
                      type="number"
                      className="form-input"
                      required
                      min="0"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      placeholder="e.g. 2999"
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Original / MRP Price (₹ INR)</label>
                    <input
                      type="number"
                      className="form-input"
                      min="0"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      placeholder="e.g. 3999"
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-textarea"
                    required
                    rows="3"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    placeholder="Footwear features, materials, cushioning, and sole details..."
                  ></textarea>
                </div>

                {/* Available Sizes selection */}
                <div className="form-group">
                  <label className="form-label">Available Footwear Sizes (UK/India):</label>
                  <div className="sizes-toggle-row">
                    {standardSizes.map((size) => {
                      const isSelected = formData.sizes.includes(size);
                      return (
                        <button
                          key={size}
                          type="button"
                          className={`size-toggle-btn ${isSelected ? 'active' : ''}`}
                          onClick={() => toggleSize(size)}
                        >
                          {isSelected && <Check size={12} />} {size}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* ============================================================
                    🚨 STRICT REQUIREMENT: EXACTLY ONE MAIN SHOE IMAGE UPLOAD
                    No 4 images, no image gallery.
                    ============================================================ */}
                <div className="form-group">
                  <label className="form-label">ONE Main Shoe Image *</label>
                  <div className="image-upload-container">
                    <input
                      type="file"
                      id="shoe-image-file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="file-input-hidden"
                    />
                    <label htmlFor="shoe-image-file" className="file-upload-box">
                      <Upload size={24} />
                      <span>Choose Shoe Image File to Upload</span>
                    </label>

                    <div className="or-divider">OR Image URL:</div>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="https://images.unsplash.com/..."
                      value={formData.image}
                      onChange={(e) => {
                        setFormData({ ...formData, image: e.target.value });
                        setImagePreview(e.target.value);
                      }}
                    />

                    {/* Single Image Preview */}
                    {imagePreview && (
                      <div className="single-preview-box">
                        <div className="preview-label">Single Main Shoe Image Preview:</div>
                        <img
                          src={imagePreview}
                          alt="Shoe Preview"
                          className="preview-shoe-img"
                        />
                      </div>
                    )}
                  </div>
                </div>

                <div className="form-group" style={{ flexDirection: 'row', alignItems: 'center', gap: '0.75rem' }}>
                  <input
                    type="checkbox"
                    id="featured-check"
                    checked={formData.featured}
                    onChange={(e) => setFormData({ ...formData, featured: e.target.checked })}
                  />
                  <label htmlFor="featured-check" className="form-label" style={{ marginBottom: 0, cursor: 'pointer' }}>
                    Feature this footwear on Homepage Spotlight
                  </label>
                </div>
              </div>

              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setIsModalOpen(false)}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submitting}
                >
                  {submitting ? 'Saving Shoe...' : editingProduct ? 'Update Product' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminProducts;
