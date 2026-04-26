import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI } from '../../services/api';
import './AdminLayout.css';
import './AdminExtra.css';
import './ProductForm.css';

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleting, setDeleting] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data } = await productAPI.getAll({ search, page, limit: 10 });
      setProducts(data.products);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchProducts(); }, [search, page]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete "${name}"? This cannot be undone.`)) return;
    setDeleting(id);
    try {
      await productAPI.delete(id);
      toast.success('Product deleted');
      fetchProducts();
    } catch {
      toast.error('Failed to delete product');
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="admin-page-header">
        <h1>Products</h1>
        <Link to="/admin/products/new" className="btn btn-primary">
          + Add Product
        </Link>
      </div>

      {/* Search */}
      <div className="admin-card" style={{ marginBottom: 24 }}>
        <div style={{ padding: '16px 24px' }}>
          <input
            className="form-input"
            placeholder="🔍 Search products..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            style={{ maxWidth: 360 }}
          />
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>All Products ({pagination.total || 0})</h3>
        </div>
        {loading ? (
          <div className="loading-center" style={{ padding: 48 }}><div className="spinner" /></div>
        ) : products.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🛍️</div>
            <h3>No products found</h3>
            <p>Add your first product to get started</p>
          </div>
        ) : (
          <>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Price</th>
                    <th>Stock</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map(p => (
                    <tr key={p._id}>
                      <td><img src={p.image.url} alt={p.name} /></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{p.name}</div>
                        <div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{p.weight}</div>
                      </td>
                      <td>
                        <span className="badge badge-gray" style={{ textTransform: 'capitalize' }}>{p.category}</span>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>₹{p.discountPrice || p.price}</div>
                        {p.discountPrice && (
                          <div style={{ fontSize: '0.78rem', color: 'var(--text-light)', textDecoration: 'line-through' }}>₹{p.price}</div>
                        )}
                      </td>
                      <td>{p.stock}</td>
                      <td>
                        <span className={`badge ${p.isAvailable ? 'badge-success' : 'badge-danger'}`}>
                          {p.isAvailable ? 'Active' : 'Hidden'}
                        </span>
                        {p.isFeatured && <span className="badge badge-warning" style={{ marginLeft: 4 }}>⭐</span>}
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 8 }}>
                          <Link to={`/admin/products/edit/${p._id}`} className="btn btn-secondary btn-sm">
                            Edit
                          </Link>
                          <button
                            className="btn btn-sm"
                            style={{ background: '#e74c3c', color: 'white' }}
                            onClick={() => handleDelete(p._id, p.name)}
                            disabled={deleting === p._id}
                          >
                            {deleting === p._id ? '...' : 'Delete'}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            {pagination.pages > 1 && (
              <div className="admin-pagination">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                  <button
                    key={p}
                    className={`page-btn ${p === page ? 'active' : ''}`}
                    onClick={() => setPage(p)}
                  >
                    {p}
                  </button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
