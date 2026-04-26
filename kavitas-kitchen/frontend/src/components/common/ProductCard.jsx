import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import toast from 'react-hot-toast';
import './ProductCard.css';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { user } = useAuth();

  const discountPct = product.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : null;

  const handleWishlist = async (e) => {
    e.preventDefault();
    if (!user) { toast.error('Please login to add to wishlist'); return; }
    try {
      await authAPI.toggleWishlist(product._id);
      toast.success('Wishlist updated ♡');
    } catch {
      toast.error('Failed to update wishlist');
    }
  };

  const stars = '★'.repeat(Math.floor(product.rating || 4)) + '☆'.repeat(5 - Math.floor(product.rating || 4));

  return (
    <div className="product-card animate-fadeIn">
      <Link to={`/products/${product._id}`} className="product-card__image-wrap">
        <img
          src={product.image?.url || 'https://via.placeholder.com/300x300?text=Kavita%27s+Kitchen'}
          alt={product.name}
          className="product-card__image"
          loading="lazy"
        />
        {discountPct && (
          <span className="product-card__discount-badge">{discountPct}% OFF</span>
        )}
        <button className="product-card__wishlist" onClick={handleWishlist} aria-label="Wishlist">♡</button>
        {!product.isAvailable && (
          <div className="product-card__out-of-stock">Out of Stock</div>
        )}
      </Link>

      <div className="product-card__body">
        <span className="product-card__category">{product.category}</span>
        <Link to={`/products/${product._id}`}>
          <h3 className="product-card__name">{product.name}</h3>
        </Link>

        <div className="product-card__rating">
          <span className="stars" style={{ fontSize: '0.8rem' }}>{stars}</span>
          <span className="product-card__rating-count">({product.numReviews || 0})</span>
        </div>

        {product.weight && (
          <p className="product-card__weight">⚖ {product.weight}</p>
        )}

        <div className="product-card__footer">
          <div className="product-card__price">
            <span className="product-card__price-current">
              ₹{(product.discountPrice || product.price).toFixed(0)}
            </span>
            {product.discountPrice && (
              <s className="product-card__price-original">₹{product.price}</s>
            )}
          </div>
          <button
            className="btn btn-primary btn-sm product-card__add-btn"
            onClick={() => addToCart(product)}
            disabled={!product.isAvailable}
          >
            {product.isAvailable ? '+ Add' : 'Unavailable'}
          </button>
        </div>
      </div>
    </div>
  );
}
