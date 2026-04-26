import { useState, useEffect, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import { productAPI } from '../../services/api';
import ProductCard from '../../components/common/ProductCard';
import './ProductsPage.css';

const CATEGORIES = ['all', 'achar', 'papad', 'mathari', 'namak-pare', 'sev', 'bhujia', 'chivda', 'khakra', 'laddoos', 'barfi', 'gujiya', 'mixture', 'chakli', 'murukku', 'other'];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [pagination, setPagination] = useState({});
  const [loading, setLoading] = useState(true);

  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';
  const sort = searchParams.get('sort') || 'newest';
  const page = Number(searchParams.get('page')) || 1;

  const [localSearch, setLocalSearch] = useState(search);

  const fetchProducts = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await productAPI.getAll({
        category: category === 'all' ? undefined : category,
        search: search || undefined,
        sort,
        page,
        limit: 12,
      });
      setProducts(data.products);
      setPagination(data.pagination);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [category, search, sort, page]);

  useEffect(() => { fetchProducts(); }, [fetchProducts]);

  const setParam = (key, value) => {
    const params = new URLSearchParams(searchParams);
    if (value) params.set(key, value); else params.delete(key);
    params.delete('page');
    setSearchParams(params);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    setParam('search', localSearch);
  };

  return (
    <div className="products-page" style={{ paddingTop: 80 }}>
      {/* Page Header */}
      <div className="products-page__header">
        <div className="container">
          <h1>🛒 Our Products</h1>
          <p>Authentic homemade snacks & sweets — made fresh, packed with love</p>

          {/* Search Bar */}
          <form className="products-search" onSubmit={handleSearch}>
            <input
              type="text"
              className="form-input products-search__input"
              placeholder="Search for achar, laddoos, bhujia..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
            />
            <button type="submit" className="btn btn-primary products-search__btn">🔍 Search</button>
          </form>
        </div>
      </div>

      <div className="container products-page__body">
        {/* Sidebar Filters */}
        <aside className="products-sidebar">
          <div className="products-sidebar__section">
            <h4>Categories</h4>
            <ul className="products-sidebar__cats">
              {CATEGORIES.map((cat) => (
                <li key={cat}>
                  <button
                    className={`products-sidebar__cat-btn ${category === cat ? 'active' : ''}`}
                    onClick={() => setParam('category', cat === 'all' ? '' : cat)}
                  >
                    {cat === 'all' ? '🍽 All Products' : cat.charAt(0).toUpperCase() + cat.slice(1).replace('-', ' ')}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="products-sidebar__section">
            <h4>Sort By</h4>
            <select
              className="form-input form-select"
              value={sort}
              onChange={(e) => setParam('sort', e.target.value)}
            >
              <option value="newest">Newest First</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Best Rated</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </aside>

        {/* Products Grid */}
        <div className="products-main">
          {/* Active filters */}
          <div className="products-active-filters">
            <p className="products-count">
              {loading ? 'Loading...' : `${pagination.total || 0} products found`}
            </p>
            <div className="products-tags">
              {category && category !== 'all' && (
                <span className="products-tag">
                  {category} <button onClick={() => setParam('category', '')}>✕</button>
                </span>
              )}
              {search && (
                <span className="products-tag">
                  "{search}" <button onClick={() => { setLocalSearch(''); setParam('search', ''); }}>✕</button>
                </span>
              )}
            </div>
          </div>

          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : products.length === 0 ? (
            <div className="empty-state">
              <div className="icon">🔍</div>
              <h3>No products found</h3>
              <p>Try a different search term or category</p>
            </div>
          ) : (
            <div className="grid-products">
              {products.map((p) => <ProductCard key={p._id} product={p} />)}
            </div>
          )}

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="pagination">
              {Array.from({ length: pagination.pages }, (_, i) => i + 1).map((p) => (
                <button
                  key={p}
                  className={`pagination__btn ${page === p ? 'active' : ''}`}
                  onClick={() => {
                    const params = new URLSearchParams(searchParams);
                    params.set('page', p);
                    setSearchParams(params);
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
