import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI } from '../../services/api';
import './AdminLayout.css';
import './AdminExtra.css';
import './ProductForm.css';

const CATEGORIES = [
  'achar','papad','mathari','namak-pare','sev','bhujia',
  'chivda','khakra','laddoos','barfi','gujiya','mixture','chakli','murukku','other'
];

export default function ProductForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [form, setForm] = useState({
    name: '', description: '', price: '', discountPrice: '',
    category: 'achar', stock: '100', weight: '250g',
    isFeatured: false, isAvailable: true,
  });
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(isEdit);

  useEffect(() => {
    if (!isEdit) return;
    productAPI.getOne(id).then(({ data }) => {
      const p = data.product;
      setForm({
        name: p.name, description: p.description,
        price: p.price, discountPrice: p.discountPrice || '',
        category: p.category, stock: p.stock, weight: p.weight,
        isFeatured: p.isFeatured, isAvailable: p.isAvailable,
      });
      setPreview(p.image.url);
    }).finally(() => setFetching(false));
  }, [id, isEdit]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { toast.error('Image must be under 5MB'); return; }
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.description || !form.price || !form.category) {
      toast.error('Please fill all required fields'); return;
    }
    if (!isEdit && !image) { toast.error('Please select a product image'); return; }

    setLoading(true);
    try {
      const fd = new FormData();
      Object.entries(form).forEach(([k, v]) => fd.append(k, v));
      if (image) fd.append('image', image);

      if (isEdit) {
        await productAPI.update(id, fd);
        toast.success('Product updated!');
      } else {
        await productAPI.create(fd);
        toast.success('Product created!');
      }
      navigate('/admin/products');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Operation failed');
    } finally {
      setLoading(false);
    }
  };

  if (fetching) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="animate-fadeIn">
      <div className="admin-page-header">
        <h1>{isEdit ? 'Edit Product' : 'Add New Product'}</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/admin/products')}>
          ← Back
        </button>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="product-form-grid">
          {/* Main Info */}
          <div>
            <div className="admin-card" style={{ marginBottom: 24 }}>
              <div className="admin-card-header"><h3>Product Information</h3></div>
              <div className="admin-card-body">
                <div className="form-group">
                  <label className="form-label">Product Name *</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} placeholder="e.g. Rajasthani Mathri" required />
                </div>
                <div className="form-group">
                  <label className="form-label">Description *</label>
                  <textarea
                    className="form-input"
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    placeholder="Describe the product, ingredients, taste..."
                    rows={4}
                    style={{ resize: 'vertical' }}
                    required
                  />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">Category *</label>
                    <select className="form-input form-select" name="category" value={form.category} onChange={handleChange}>
                      {CATEGORIES.map(c => (
                        <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1).replace('-', ' ')}</option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label className="form-label">Weight / Size</label>
                    <input className="form-input" name="weight" value={form.weight} onChange={handleChange} placeholder="e.g. 250g" />
                  </div>
                </div>
              </div>
            </div>

            <div className="admin-card">
              <div className="admin-card-header"><h3>Pricing & Inventory</h3></div>
              <div className="admin-card-body">
                <div className="form-row-2">
                  <div className="form-group">
                    <label className="form-label">MRP (₹) *</label>
                    <input className="form-input" type="number" name="price" value={form.price} onChange={handleChange} placeholder="150" min="0" required />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Sale Price (₹)</label>
                    <input className="form-input" type="number" name="discountPrice" value={form.discountPrice} onChange={handleChange} placeholder="120 (optional)" min="0" />
                  </div>
                </div>
                <div className="form-group">
                  <label className="form-label">Stock Quantity</label>
                  <input className="form-input" type="number" name="stock" value={form.stock} onChange={handleChange} min="0" />
                </div>
                <div className="form-toggles">
                  <label className="toggle-label">
                    <input type="checkbox" name="isFeatured" checked={form.isFeatured} onChange={handleChange} />
                    <span>⭐ Feature on Homepage</span>
                  </label>
                  <label className="toggle-label">
                    <input type="checkbox" name="isAvailable" checked={form.isAvailable} onChange={handleChange} />
                    <span>✅ Available for Sale</span>
                  </label>
                </div>
              </div>
            </div>
          </div>

          {/* Image upload */}
          <div>
            <div className="admin-card">
              <div className="admin-card-header"><h3>Product Image</h3></div>
              <div className="admin-card-body">
                <div className="image-upload-area" onClick={() => document.getElementById('img-input').click()}>
                  {preview ? (
                    <img src={preview} alt="Preview" className="img-preview" />
                  ) : (
                    <div className="img-placeholder">
                      <span>📸</span>
                      <p>Click to upload image</p>
                      <small>JPG, PNG, WebP — max 5MB</small>
                    </div>
                  )}
                </div>
                <input id="img-input" type="file" accept="image/*" onChange={handleImageChange} style={{ display: 'none' }} />
                {preview && (
                  <button type="button" className="btn btn-secondary btn-sm btn-block" style={{ marginTop: 12 }}
                    onClick={() => document.getElementById('img-input').click()}>
                    Change Image
                  </button>
                )}
                {isEdit && !image && (
                  <p style={{ fontSize: '0.8rem', color: 'var(--text-light)', textAlign: 'center', marginTop: 8 }}>
                    Leave empty to keep current image
                  </p>
                )}
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-block btn-lg" style={{ marginTop: 20 }} disabled={loading}>
              {loading ? <><span className="spinner spinner-sm" /> {isEdit ? 'Updating...' : 'Creating...'}</>
                : isEdit ? '💾 Update Product' : '✨ Create Product'}
            </button>
            <button type="button" className="btn btn-secondary btn-block" style={{ marginTop: 10 }}
              onClick={() => navigate('/admin/products')}>
              Cancel
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
