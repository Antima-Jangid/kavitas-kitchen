import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { productAPI, authAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './ProductDetailPage.css';

const CATEGORY_LABELS = {
  achar: 'Achar', papad: 'Papad', mathari: 'Mathari', 'namak-pare': 'Namak Pare',
  sev: 'Sev', bhujia: 'Bhujia', chivda: 'Chivda', khakra: 'Khakra',
  laddoos: 'Laddoos', barfi: 'Barfi', gujiya: 'Gujiya', mixture: 'Mixture',
  chakli: 'Chakli', murukku: 'Murukku', other: 'Other'
};

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, setIsCartOpen } = useCart();
  const { user } = useAuth();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [qty, setQty] = useState(1);
  const [inWishlist, setInWishlist] = useState(false);
  const [wishlistLoading, setWishlistLoading] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await productAPI.getOne(id);
        setProduct(data.product);
      } catch {
        toast.error('Product not found');
        navigate('/products');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  useEffect(() => {
    if (user) {
      authAPI.getProfile().then(({ data }) => {
        setInWishlist(data.user.wishlist?.some(p => (p._id || p) === id));
      }).catch(() => {});
    }
  }, [user, id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setIsCartOpen(true);
  };

  const handleBuyNow = () => {
    addToCart(product, qty);
    navigate('/checkout');
  };

  const handleWishlist = async () => {
    if (!user) { toast.error('Please login to save wishlist'); navigate('/login'); return; }
    setWishlistLoading(true);
    try {
      await authAPI.toggleWishlist(id);
      setInWishlist(!inWishlist);
      toast.success(inWishlist ? 'Removed from wishlist' : 'Added to wishlist ❤️');
    } catch {
      toast.error('Failed to update wishlist');
    } finally {
      setWishlistLoading(false);
    }
  };

  const discount = product?.discountPrice
    ? Math.round(((product.price - product.discountPrice) / product.price) * 100)
    : 0;

  if (loading) return <div className="loading-center" style={{ minHeight: '60vh' }}><div className="spinner" /></div>;
  if (!product) return null;

  return (
    <div className="detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link> / <Link to="/products">Products</Link> / <span>{product.name}</span>
        </nav>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-image-wrap">
            <img src={product.image.url} alt={product.name} className="detail-image" />
            {discount > 0 && <div className="detail-badge-discount">{discount}% OFF</div>}
            {!product.isAvailable && <div className="detail-badge-oos">Out of Stock</div>}
          </div>

          {/* Info */}
          <div className="detail-info animate-fadeIn">
            <span className="badge badge-primary">{CATEGORY_LABELS[product.category] || product.category}</span>
            <h1 className="detail-name">{product.name}</h1>

            {/* Rating */}
            <div className="detail-rating">
              <div className="stars">{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))}</div>
              <span className="rating-count">{product.rating.toFixed(1)} ({product.numReviews} reviews)</span>
            </div>

            {/* Price */}
            <div className="detail-price-block">
              {product.discountPrice ? (
                <>
                  <span className="detail-price-final">₹{product.discountPrice}</span>
                  <span className="detail-price-original">₹{product.price}</span>
                  <span className="badge badge-success">Save ₹{product.price - product.discountPrice}</span>
                </>
              ) : (
                <span className="detail-price-final">₹{product.price}</span>
              )}
            </div>

            <p className="detail-weight">📦 {product.weight}</p>

            <p className="detail-description">{product.description}</p>

            {/* Quantity */}
            {product.isAvailable && (
              <div className="detail-qty">
                <label>Quantity</label>
                <div className="qty-control">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))}>−</button>
                  <span>{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))}>+</button>
                </div>
                <span className="stock-info">{product.stock} in stock</span>
              </div>
            )}

            {/* Actions */}
            <div className="detail-actions">
              {product.isAvailable ? (
                <>
                  <button className="btn btn-secondary btn-lg" onClick={handleAddToCart}>
                    🛒 Add to Cart
                  </button>
                  <button className="btn btn-primary btn-lg" onClick={handleBuyNow}>
                    Buy Now →
                  </button>
                </>
              ) : (
                <button className="btn btn-secondary btn-lg" disabled>Out of Stock</button>
              )}
              <button
                className={`wishlist-btn ${inWishlist ? 'active' : ''}`}
                onClick={handleWishlist}
                disabled={wishlistLoading}
                title={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
              >
                {inWishlist ? '❤️' : '🤍'}
              </button>
            </div>

            {/* Delivery Info */}
            <div className="detail-delivery">
              <div className="delivery-item"><span>🚚</span> Free delivery on orders above ₹499</div>
              <div className="delivery-item"><span>🔒</span> Secure payment via Razorpay</div>
              <div className="delivery-item"><span>🌿</span> Made with natural ingredients</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
