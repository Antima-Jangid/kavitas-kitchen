import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { orderAPI } from '../../services/api';
import './AdminLayout.css';
import './AdminExtra.css';

const STATUS_COLORS = {
  processing: 'badge-warning', confirmed: 'badge-info',
  shipped: 'badge-primary', delivered: 'badge-success', cancelled: 'badge-danger',
};
const ORDER_STATUSES = ['processing', 'confirmed', 'shipped', 'delivered', 'cancelled'];

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [updating, setUpdating] = useState(null);
  const [page, setPage] = useState(1);
  const [pagination, setPagination] = useState({});

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const { data } = await orderAPI.getAll({ status: filter || undefined, page, limit: 15 });
      setOrders(data.orders);
      setPagination(data.pagination);
    } catch {
      toast.error('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchOrders(); }, [filter, page]);

  const handleStatusChange = async (orderId, newStatus) => {
    setUpdating(orderId);
    try {
      await orderAPI.updateStatus(orderId, newStatus);
      setOrders(prev => prev.map(o => o._id === orderId ? { ...o, orderStatus: newStatus } : o));
      toast.success('Order status updated');
    } catch {
      toast.error('Failed to update status');
    } finally {
      setUpdating(null);
    }
  };

  return (
    <div className="animate-fadeIn">
      <div className="admin-page-header">
        <h1>Orders</h1>
      </div>

      {/* Filter */}
      <div className="admin-card" style={{ marginBottom: 24 }}>
        <div style={{ padding: '16px 24px', display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <button className={`filter-btn ${filter === '' ? 'active' : ''}`} onClick={() => { setFilter(''); setPage(1); }}>All</button>
          {ORDER_STATUSES.map(s => (
            <button key={s} className={`filter-btn ${filter === s ? 'active' : ''}`} onClick={() => { setFilter(s); setPage(1); }}>
              {s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>Orders ({pagination.total || 0})</h3>
        </div>
        {loading ? (
          <div className="loading-center" style={{ padding: 48 }}><div className="spinner" /></div>
        ) : orders.length === 0 ? (
          <div className="empty-state"><div className="icon">📦</div><h3>No orders found</h3></div>
        ) : (
          <>
            <div className="admin-table-wrap">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Customer</th>
                    <th>Items</th>
                    <th>Total</th>
                    <th>Payment</th>
                    <th>Status</th>
                    <th>Date</th>
                    <th>Update Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map(order => (
                    <tr key={order._id}>
                      <td><code style={{ fontSize: '0.78rem' }}>#{order._id.slice(-8).toUpperCase()}</code></td>
                      <td>
                        <div style={{ fontWeight: 600 }}>{order.user?.name}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{order.user?.email}</div>
                      </td>
                      <td>
                        <div style={{ display: 'flex', gap: 4 }}>
                          {order.orderItems.slice(0, 2).map((item, i) => (
                            <img key={i} src={item.image} alt={item.name} style={{ width: 32, height: 32, borderRadius: 6, objectFit: 'cover' }} />
                          ))}
                          {order.orderItems.length > 2 && (
                            <div style={{ width: 32, height: 32, borderRadius: 6, background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}>
                              +{order.orderItems.length - 2}
                            </div>
                          )}
                        </div>
                      </td>
                      <td><strong>₹{order.totalPrice.toLocaleString()}</strong></td>
                      <td>
                        <span className={`badge ${order.paymentStatus === 'paid' ? 'badge-success' : 'badge-warning'}`}>
                          {order.paymentStatus}
                        </span>
                      </td>
                      <td>
                        <span className={`badge ${STATUS_COLORS[order.orderStatus]}`}>
                          {order.orderStatus}
                        </span>
                      </td>
                      <td style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                        {new Date(order.createdAt).toLocaleDateString('en-IN')}
                      </td>
                      <td>
                        <select
                          className="form-input form-select"
                          style={{ padding: '6px 32px 6px 10px', fontSize: '0.82rem', minWidth: 130 }}
                          value={order.orderStatus}
                          onChange={e => handleStatusChange(order._id, e.target.value)}
                          disabled={updating === order._id}
                        >
                          {ORDER_STATUSES.map(s => (
                            <option key={s} value={s}>{s.charAt(0).toUpperCase() + s.slice(1)}</option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {pagination.pages > 1 && (
              <div className="admin-pagination">
                {Array.from({ length: pagination.pages }, (_, i) => i + 1).map(p => (
                  <button key={p} className={`page-btn ${p === page ? 'active' : ''}`} onClick={() => setPage(p)}>{p}</button>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
