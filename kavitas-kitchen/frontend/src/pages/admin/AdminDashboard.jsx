import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminAPI } from '../../services/api';
import './AdminLayout.css';
import './AdminDashboard.css';

const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const STATUS_COLORS = {
  processing: 'badge-warning', confirmed: 'badge-info',
  shipped: 'badge-primary', delivered: 'badge-success', cancelled: 'badge-danger',
};

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminAPI.getDashboard().then(({ data: d }) => setData(d)).finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;
  if (!data) return null;

  const { stats, recentOrders, monthlyRevenue, topProducts } = data;

  return (
    <div className="animate-fadeIn">
      <div className="admin-page-header">
        <div>
          <h1>Dashboard</h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Welcome back! Here's your store overview.</p>
        </div>
      </div>

      {/* Stat Cards */}
      <div className="stat-cards">
        <div className="stat-card primary">
          <span className="stat-icon">💰</span>
          <span className="stat-value">₹{stats.totalRevenue.toLocaleString()}</span>
          <span className="stat-label">Total Revenue</span>
        </div>
        <div className="stat-card accent">
          <span className="stat-icon">📦</span>
          <span className="stat-value">{stats.totalOrders}</span>
          <span className="stat-label">Total Orders</span>
        </div>
        <div className="stat-card green">
          <span className="stat-icon">🛍️</span>
          <span className="stat-value">{stats.totalProducts}</span>
          <span className="stat-label">Products</span>
        </div>
        <div className="stat-card blue">
          <span className="stat-icon">👥</span>
          <span className="stat-value">{stats.totalUsers}</span>
          <span className="stat-label">Customers</span>
        </div>
      </div>

      <div className="dashboard-grid">
        {/* Recent Orders */}
        <div className="admin-card" style={{ gridColumn: '1 / -1' }}>
          <div className="admin-card-header">
            <h3>Recent Orders</h3>
            <Link to="/admin/orders" className="btn btn-secondary btn-sm">View All</Link>
          </div>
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
                </tr>
              </thead>
              <tbody>
                {recentOrders.map(order => (
                  <tr key={order._id}>
                    <td><code style={{ fontSize: '0.8rem' }}>#{order._id.slice(-8).toUpperCase()}</code></td>
                    <td>
                      <div style={{ fontWeight: 600 }}>{order.user?.name || 'N/A'}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-light)' }}>{order.user?.email}</div>
                    </td>
                    <td>{order.orderItems.length} item{order.orderItems.length !== 1 ? 's' : ''}</td>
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
                    <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                      {new Date(order.createdAt).toLocaleDateString('en-IN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Monthly Revenue */}
        <div className="admin-card">
          <div className="admin-card-header"><h3>Monthly Revenue</h3></div>
          <div className="admin-card-body">
            {monthlyRevenue.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>No revenue data yet</p>
            ) : (
              <div className="revenue-chart">
                {monthlyRevenue.map((m, i) => {
                  const max = Math.max(...monthlyRevenue.map(r => r.revenue));
                  const pct = max > 0 ? (m.revenue / max) * 100 : 0;
                  return (
                    <div key={i} className="rev-bar-wrap" title={`₹${m.revenue.toLocaleString()}`}>
                      <div className="rev-amount">₹{(m.revenue / 1000).toFixed(1)}k</div>
                      <div className="rev-bar-track">
                        <div className="rev-bar" style={{ height: `${pct}%` }} />
                      </div>
                      <div className="rev-month">{MONTHS[m._id.month - 1]}</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* Top Products */}
        <div className="admin-card">
          <div className="admin-card-header">
            <h3>Top Selling Products</h3>
            <Link to="/admin/products" className="btn btn-secondary btn-sm">Manage</Link>
          </div>
          <div className="admin-card-body">
            {topProducts.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', textAlign: 'center', padding: '20px 0' }}>No sales data yet</p>
            ) : (
              <div className="top-products">
                {topProducts.map((p, i) => (
                  <div key={i} className="top-product-row">
                    <span className="top-rank">#{i + 1}</span>
                    <span className="top-name">{p.name}</span>
                    <span className="top-sold">{p.totalSold} sold</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
