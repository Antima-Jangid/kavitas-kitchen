import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import './CartDrawer.css';

export default function CartDrawer() {
  const { cartItems, isCartOpen, setIsCartOpen, removeFromCart, updateQuantity, cartTotal, cartCount } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleCheckout = () => {
    setIsCartOpen(false);
    if (!user) {
      navigate('/login?redirect=/checkout');
    } else {
      navigate('/checkout');
    }
  };

  const shippingPrice = cartTotal > 499 ? 0 : (cartItems.length > 0 ? 50 : 0);

  return (
    <>
      {/* Overlay */}
      {isCartOpen && (
        <div className="cart-overlay" onClick={() => setIsCartOpen(false)} />
      )}

      {/* Drawer */}
      <div className={`cart-drawer ${isCartOpen ? 'cart-drawer--open' : ''}`}>
        <div className="cart-drawer__header">
          <h3>🛒 My Cart {cartCount > 0 && <span className="cart-drawer__count">{cartCount}</span>}</h3>
          <button className="cart-drawer__close" onClick={() => setIsCartOpen(false)}>✕</button>
        </div>

        <div className="cart-drawer__body">
          {cartItems.length === 0 ? (
            <div className="cart-drawer__empty">
              <div style={{ fontSize: '3.5rem', marginBottom: 12 }}>🛒</div>
              <h4>Your cart is empty</h4>
              <p>Add some delicious snacks!</p>
              <Link to="/products" className="btn btn-primary btn-sm" onClick={() => setIsCartOpen(false)}>
                Browse Products
              </Link>
            </div>
          ) : (
            <ul className="cart-items">
              {cartItems.map((item) => (
                <li key={item._id} className="cart-item">
                  <img
                    src={item.image?.url || 'https://via.placeholder.com/70x70?text=Food'}
                    alt={item.name}
                    className="cart-item__img"
                  />
                  <div className="cart-item__info">
                    <p className="cart-item__name">{item.name}</p>
                    <p className="cart-item__price">
                      ₹{(item.discountPrice || item.price).toFixed(0)}
                      {item.discountPrice && (
                        <s className="cart-item__original">₹{item.price}</s>
                      )}
                    </p>
                    <div className="cart-item__qty">
                      <button onClick={() => updateQuantity(item._id, item.quantity - 1)}>−</button>
                      <span>{item.quantity}</span>
                      <button onClick={() => updateQuantity(item._id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                  <div className="cart-item__right">
                    <p className="cart-item__subtotal">₹{((item.discountPrice || item.price) * item.quantity).toFixed(0)}</p>
                    <button className="cart-item__remove" onClick={() => removeFromCart(item._id)}>🗑</button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="cart-drawer__footer">
            <div className="cart-summary">
              <div className="cart-summary__row">
                <span>Subtotal</span>
                <span>₹{cartTotal.toFixed(0)}</span>
              </div>
              <div className="cart-summary__row">
                <span>Shipping</span>
                <span className={shippingPrice === 0 ? 'cart-summary__free' : ''}>
                  {shippingPrice === 0 ? '🎉 FREE' : `₹${shippingPrice}`}
                </span>
              </div>
              {shippingPrice > 0 && (
                <p className="cart-summary__shipping-note">
                  Add ₹{(499 - cartTotal).toFixed(0)} more for free shipping!
                </p>
              )}
              <div className="cart-summary__row cart-summary__total">
                <span>Total</span>
                <span>₹{(cartTotal + shippingPrice).toFixed(0)}</span>
              </div>
            </div>
            <button className="btn btn-primary btn-block btn-lg" onClick={handleCheckout}>
              Proceed to Checkout →
            </button>
            <button className="cart-drawer__continue" onClick={() => setIsCartOpen(false)}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
