import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import './OrderDetailPage.css';

const STATUS_STEPS = ['processing', 'confirmed', 'shipped', 'delivered'];
const STATUS_COLORS = {
  processing: 'badge-warning', confirmed: 'badge-info',
  shipped: 'badge-primary', delivered: 'badge-success', cancelled: 'badge-danger',
};

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getOne(id).then(({ data }) => setOrder(data.order)).finally(() => setLoading(false));
  }, [id]);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!order) return <div className="container"><p>Order not found</p></div>;

  const stepIndex = STATUS_STEPS.indexOf(order.orderStatus);

  return (
    <div className="order-detail-page">
      <div className="container">
        <div className="detail-nav">
          <Link to="/orders" className="back-link">← Back to Orders</Link>
          <span className={`badge ${STATUS_COLORS[order.orderStatus]}`}>
            {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
          </span>
        </div>

        <div className="od-grid">
          {/* Left column */}
          <div>
            {/* Order Progress */}
            {order.orderStatus !== 'cancelled' && (
              <div className="od-section">
                <h3>Order Progress</h3>
                <div className="progress-track">
                  {STATUS_STEPS.map((step, i) => (
                    <div key={step} className={`track-step ${i <= stepIndex ? 'done' : ''}`}>
                      <div className="track-dot">{i <= stepIndex ? '✓' : i + 1}</div>
                      <span>{step.charAt(0).toUpperCase() + step.slice(1)}</span>
                      {i < STATUS_STEPS.length - 1 && (
                        <div className={`track-line ${i < stepIndex ? 'done' : ''}`} />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Items */}
            <div className="od-section">
              <h3>Order Items</h3>
              {order.orderItems.map((item, i) => (
                <div key={i} className="od-item">
                  <img src={item.image} alt={item.name} />
                  <div className="od-item-info">
                    <p className="od-item-name">{item.name}</p>
                    <p className="od-item-qty">Qty: {item.quantity} × ₹{item.price}</p>
                  </div>
                  <strong className="od-item-total">₹{(item.price * item.quantity).toLocaleString()}</strong>
                </div>
              ))}
            </div>

            {/* Delivery Address */}
            <div className="od-section">
              <h3>Delivery Address</h3>
              <div className="addr-block">
                <p><strong>{order.shippingAddress.name}</strong></p>
                <p>{order.shippingAddress.street}</p>
                <p>{order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}</p>
                <p>📞 {order.shippingAddress.phone}</p>
              </div>
            </div>
          </div>

          {/* Right column: Summary */}
          <div>
            <div className="od-section od-summary">
              <h3>Payment Summary</h3>
              <div className="summary-row">
                <span>Order ID</span>
                <code>#{order._id.slice(-10).toUpperCase()}</code>
              </div>
              <div className="summary-row">
                <span>Date</span>
                <span>{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="summary-row">
                <span>Payment</span>
                <span className={`badge ${order.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                  {order.paymentStatus}
                </span>
              </div>
              <div className="summary-row">
                <span>Method</span>
                <span>{order.paymentMethod === 'razorpay' ? '💳 Razorpay' : '💵 Cash on Delivery'}</span>
              </div>
              <hr style={{ border: 'none', borderTop: '1px solid var(--border)', margin: '16px 0' }} />
              <div className="summary-row">
                <span>Items Total</span>
                <span>₹{order.itemsPrice.toLocaleString()}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{order.shippingPrice === 0 ? <span style={{ color: '#27ae60', fontWeight: 700 }}>FREE</span> : `₹${order.shippingPrice}`}</span>
              </div>
              <div className="summary-row total-row">
                <strong>Total Paid</strong>
                <strong>₹{order.totalPrice.toLocaleString()}</strong>
              </div>

              {order.razorpayPaymentId && (
                <div className="payment-id">
                  <p><small>Payment ID: {order.razorpayPaymentId}</small></p>
                </div>
              )}
            </div>

            <Link to="/products" className="btn btn-primary btn-block" style={{ marginTop: 12 }}>
              Continue Shopping →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
