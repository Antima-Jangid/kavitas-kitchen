import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import './WishlistPage.css';

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addToCart, setIsCartOpen } = useCart();

  useEffect(() => {
    authAPI.getProfile()
      .then(({ data }) => setWishlist(data.user.wishlist || []))
      .finally(() => setLoading(false));
  }, []);

  const removeFromWishlist = async (productId) => {
    try {
      await authAPI.toggleWishlist(productId);
      setWishlist(prev => prev.filter(p => p._id !== productId));
      toast.success('Removed from wishlist');
    } catch {
      toast.error('Failed to remove');
    }
  };

  const handleAddToCart = (product) => {
    addToCart(product);
    setIsCartOpen(true);
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="wishlist-page">
      <div className="container">
        <h1>My Wishlist</h1>
        <p className="page-subtitle">{wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}</p>

        {wishlist.length === 0 ? (
          <div className="empty-state">
            <div className="icon">🤍</div>
            <h3>Your wishlist is empty</h3>
            <p>Save products you love to come back to them later</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
              Browse Products →
            </Link>
          </div>
        ) : (
          <div className="wishlist-grid">
            {wishlist.map(product => (
              <div key={product._id} className="wishlist-card card">
                <Link to={`/products/${product._id}`} className="wl-img-wrap">
                  <img src={product.image.url} alt={product.name} />
                </Link>
                <div className="wl-info">
                  <Link to={`/products/${product._id}`}>
                    <h4>{product.name}</h4>
                  </Link>
                  <div className="wl-price">
                    {product.discountPrice ? (
                      <>
                        <span className="price-final">₹{product.discountPrice}</span>
                        <span className="price-original">₹{product.price}</span>
                      </>
                    ) : (
                      <span className="price-final">₹{product.price}</span>
                    )}
                  </div>
                  <div className="wl-actions">
                    <button className="btn btn-primary btn-sm" onClick={() => handleAddToCart(product)}>
                      Add to Cart
                    </button>
                    <button className="btn-remove" onClick={() => removeFromWishlist(product._id)} title="Remove">
                      🗑️
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
