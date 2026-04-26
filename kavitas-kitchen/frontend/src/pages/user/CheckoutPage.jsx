import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { orderAPI, paymentAPI } from '../../services/api';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import './CheckoutPage.css';

export default function CheckoutPage() {
  const { cartItems, cartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState({
    name: user?.name || '',
    phone: '',
    street: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('razorpay');
  const [loading, setLoading] = useState(false);

  const shipping = cartTotal >= 499 ? 0 : 50;
  const total = cartTotal + shipping;

  const handleChange = (e) => setAddress({ ...address, [e.target.name]: e.target.value });

  const validate = () => {
    const { name, phone, street, city, state, pincode } = address;
    if (!name || !phone || !street || !city || !state || !pincode) {
      toast.error('Please fill in all delivery details'); return false;
    }
    if (!/^\d{10}$/.test(phone)) { toast.error('Enter a valid 10-digit phone number'); return false; }
    if (!/^\d{6}$/.test(pincode)) { toast.error('Enter a valid 6-digit pincode'); return false; }
    return true;
  };

  const placeOrder = async () => {
    if (cartItems.length === 0) { toast.error('Your cart is empty'); return; }
    if (!validate()) return;

    setLoading(true);
    try {
      // 1. Create order in DB
      const orderData = {
        orderItems: cartItems.map(item => ({
          product: item._id,
          name: item.name,
          image: item.image.url,
          price: item.discountPrice || item.price,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        paymentMethod,
      };

      const { data: orderRes } = await orderAPI.create(orderData);
      const orderId = orderRes.order._id;

      if (paymentMethod === 'cod') {
        clearCart();
        toast.success('Order placed successfully! 🎉');
        navigate(`/orders/${orderId}`);
        return;
      }

      // 2. Create Razorpay order
      const { data: rpData } = await paymentAPI.createRazorpayOrder(orderId);

      // 3. Open Razorpay checkout
      const options = {
        key: rpData.key,
        amount: rpData.razorpayOrder.amount,
        currency: 'INR',
        name: "Kavita's Kitchen",
        description: 'Authentic Homemade Snacks',
        image: '/favicon.svg',
        order_id: rpData.razorpayOrder.id,
        handler: async (response) => {
          try {
            // 4. Verify payment
            await paymentAPI.verifyPayment({
              razorpay_order_id: response.razorpay_order_id,
              razorpay_payment_id: response.razorpay_payment_id,
              razorpay_signature: response.razorpay_signature,
              orderId,
            });
            clearCart();
            toast.success('Payment successful! Order confirmed 🎉');
            navigate(`/orders/${orderId}`);
          } catch {
            toast.error('Payment verification failed. Contact support.');
          }
        },
        prefill: {
          name: address.name,
          contact: address.phone,
          email: user?.email || '',
        },
        theme: { color: '#c0392b' },
        modal: {
          ondismiss: async () => {
            await paymentAPI.paymentFailed(orderId);
            toast.error('Payment cancelled');
            setLoading(false);
          },
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setLoading(false);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to place order');
      setLoading(false);
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container">
        <div className="empty-state">
          <div className="icon">🛒</div>
          <h3>Your cart is empty</h3>
          <p>Add some delicious items before checking out</p>
          <button className="btn btn-primary" style={{ marginTop: 20 }} onClick={() => navigate('/products')}>
            Browse Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page">
      <div className="container">
        <h1 className="checkout-title">Checkout</h1>

        <div className="checkout-grid">
          {/* Left: Address + Payment */}
          <div className="checkout-left">
            {/* Delivery Address */}
            <div className="checkout-section">
              <h3>📍 Delivery Address</h3>
              <div className="addr-grid">
                <div className="form-group">
                  <label className="form-label">Full Name *</label>
                  <input className="form-input" name="name" value={address.name} onChange={handleChange} placeholder="Recipient name" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone Number *</label>
                  <input className="form-input" name="phone" value={address.phone} onChange={handleChange} placeholder="10-digit mobile" maxLength={10} />
                </div>
                <div className="form-group addr-full">
                  <label className="form-label">Street Address *</label>
                  <input className="form-input" name="street" value={address.street} onChange={handleChange} placeholder="House no, street, area" />
                </div>
                <div className="form-group">
                  <label className="form-label">City *</label>
                  <input className="form-input" name="city" value={address.city} onChange={handleChange} placeholder="City" />
                </div>
                <div className="form-group">
                  <label className="form-label">State *</label>
                  <input className="form-input" name="state" value={address.state} onChange={handleChange} placeholder="State" />
                </div>
                <div className="form-group">
                  <label className="form-label">Pincode *</label>
                  <input className="form-input" name="pincode" value={address.pincode} onChange={handleChange} placeholder="6-digit pincode" maxLength={6} />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="checkout-section">
              <h3>💳 Payment Method</h3>
              <div className="payment-options">
                <label className={`payment-opt ${paymentMethod === 'razorpay' ? 'active' : ''}`}>
                  <input type="radio" value="razorpay" checked={paymentMethod === 'razorpay'} onChange={() => setPaymentMethod('razorpay')} />
                  <div className="pay-icon">💳</div>
                  <div>
                    <strong>Razorpay</strong>
                    <p>Cards, UPI, Net Banking, Wallets</p>
                  </div>
                </label>
                <label className={`payment-opt ${paymentMethod === 'cod' ? 'active' : ''}`}>
                  <input type="radio" value="cod" checked={paymentMethod === 'cod'} onChange={() => setPaymentMethod('cod')} />
                  <div className="pay-icon">💵</div>
                  <div>
                    <strong>Cash on Delivery</strong>
                    <p>Pay when order arrives</p>
                  </div>
                </label>
              </div>
            </div>
          </div>

          {/* Right: Order Summary */}
          <div className="checkout-right">
            <div className="order-summary">
              <h3>Order Summary</h3>

              <div className="summary-items">
                {cartItems.map(item => (
                  <div key={item._id} className="summary-item">
                    <img src={item.image.url} alt={item.name} />
                    <div className="summary-item-info">
                      <span className="summary-item-name">{item.name}</span>
                      <span className="summary-item-qty">Qty: {item.quantity}</span>
                    </div>
                    <span className="summary-item-price">
                      ₹{((item.discountPrice || item.price) * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))}
              </div>

              <div className="summary-calc">
                <div className="calc-row">
                  <span>Items Total</span>
                  <span>₹{cartTotal.toLocaleString()}</span>
                </div>
                <div className="calc-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? <span className="free">FREE</span> : `₹${shipping}`}</span>
                </div>
                {shipping > 0 && (
                  <div className="calc-hint">Add ₹{499 - cartTotal} more for free shipping</div>
                )}
                <div className="calc-row total">
                  <span>Total</span>
                  <span>₹{total.toLocaleString()}</span>
                </div>
              </div>

              <button className="btn btn-primary btn-block btn-lg" onClick={placeOrder} disabled={loading}>
                {loading
                  ? <><span className="spinner spinner-sm" /> Processing...</>
                  : paymentMethod === 'cod'
                    ? '📦 Place Order'
                    : '💳 Proceed to Payment'
                }
              </button>

              <p className="secure-note">🔒 Secured by Razorpay — 100% safe checkout</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
