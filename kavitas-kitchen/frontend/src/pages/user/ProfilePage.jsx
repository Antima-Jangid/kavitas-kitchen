import { useState } from 'react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { authAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './ProfilePage.css';
import './OrderDetailPage.css';

export default function ProfilePage() {
  const { user, updateUser, logout } = useAuth();
  const [form, setForm] = useState({
    name: user?.name || '',
    street: user?.address?.street || '',
    city: user?.address?.city || '',
    state: user?.address?.state || '',
    pincode: user?.address?.pincode || '',
    phone: user?.address?.phone || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await authAPI.updateProfile({
        name: form.name,
        address: { street: form.street, city: form.city, state: form.state, pincode: form.pincode, phone: form.phone },
      });
      updateUser({ ...user, name: data.user.name, address: data.user.address });
      toast.success('Profile updated successfully!');
    } catch {
      toast.error('Failed to update profile');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-page">
      <div className="container">
        <div className="profile-grid">
          {/* Sidebar */}
          <div className="profile-sidebar">
            <div className="profile-avatar">
              <div className="avatar-circle">
                {user?.name?.charAt(0).toUpperCase()}
              </div>
              <h3>{user?.name}</h3>
              <p>{user?.email}</p>
              {user?.isAdmin && <span className="badge badge-primary">Admin</span>}
            </div>

            <nav className="profile-nav">
              <Link to="/orders" className="profile-nav-item">
                📦 My Orders
              </Link>
              <Link to="/wishlist" className="profile-nav-item">
                ❤️ Wishlist
              </Link>
              {user?.isAdmin && (
                <Link to="/admin" className="profile-nav-item admin-link">
                  ⚙️ Admin Panel
                </Link>
              )}
              <button className="profile-nav-item logout" onClick={logout}>
                🚪 Logout
              </button>
            </nav>
          </div>

          {/* Form */}
          <div className="profile-main">
            <div className="od-section">
              <h3>Personal Information</h3>
              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <label className="form-label">Full Name</label>
                  <input className="form-input" name="name" value={form.name} onChange={handleChange} />
                </div>
                <div className="form-group">
                  <label className="form-label">Email Address</label>
                  <input className="form-input" value={user?.email} disabled style={{ opacity: 0.7 }} />
                  <small style={{ color: 'var(--text-light)', fontSize: '0.8rem' }}>Email cannot be changed</small>
                </div>

                <h4 style={{ marginBottom: 16, marginTop: 8 }}>Delivery Address</h4>
                <div className="addr-grid">
                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input className="form-input" name="phone" value={form.phone} onChange={handleChange} placeholder="Mobile number" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Pincode</label>
                    <input className="form-input" name="pincode" value={form.pincode} onChange={handleChange} placeholder="6-digit pincode" />
                  </div>
                  <div className="form-group addr-full">
                    <label className="form-label">Street Address</label>
                    <input className="form-input" name="street" value={form.street} onChange={handleChange} placeholder="House no, street, area" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">City</label>
                    <input className="form-input" name="city" value={form.city} onChange={handleChange} placeholder="City" />
                  </div>
                  <div className="form-group">
                    <label className="form-label">State</label>
                    <input className="form-input" name="state" value={form.state} onChange={handleChange} placeholder="State" />
                  </div>
                </div>

                <button type="submit" className="btn btn-primary" disabled={loading}>
                  {loading ? <><span className="spinner spinner-sm" /> Saving...</> : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
