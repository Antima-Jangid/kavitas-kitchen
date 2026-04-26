import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { orderAPI } from '../../services/api';
import './OrdersPage.css';

const STATUS_COLORS = {
  processing: 'badge-warning',
  confirmed: 'badge-info',
  shipped: 'badge-primary',
  delivered: 'badge-success',
  cancelled: 'badge-danger',
};

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    orderAPI.getMyOrders()
      .then(({ data }) => setOrders(data.orders))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="orders-page">
      <div className="container">
        <h1>My Orders</h1>
        <p className="page-subtitle">Track and manage all your orders</p>

        {orders.length === 0 ? (
          <div className="empty-state">
            <div className="icon">📦</div>
            <h3>No orders yet</h3>
            <p>Start shopping to see your orders here</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: 20, display: 'inline-flex' }}>
              Browse Products →
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map(order => (
              <div key={order._id} className="order-card card">
                <div className="order-header">
                  <div>
                    <p className="order-id">Order #{order._id.slice(-8).toUpperCase()}</p>
                    <p className="order-date">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className="order-badges">
                    <span className={`badge ${STATUS_COLORS[order.orderStatus]}`}>
                      {order.orderStatus.charAt(0).toUpperCase() + order.orderStatus.slice(1)}
                    </span>
                    <span className={`badge ${order.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                      {order.paymentStatus === 'paid' ? '✓ Paid' : 'Pending'}
                    </span>
                  </div>
                </div>

                <div className="order-items">
                  {order.orderItems.slice(0, 3).map((item, i) => (
                    <div key={i} className="order-item-thumb">
                      <img src={item.image} alt={item.name} />
                      <span>{item.quantity}×</span>
                    </div>
                  ))}
                  {order.orderItems.length > 3 && (
                    <div className="order-item-more">+{order.orderItems.length - 3}</div>
                  )}
                </div>

                <div className="order-footer">
                  <div className="order-total">
                    <span>Total:</span>
                    <strong>₹{order.totalPrice.toLocaleString()}</strong>
                  </div>
                  <Link to={`/orders/${order._id}`} className="btn btn-secondary btn-sm">
                    View Details →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
