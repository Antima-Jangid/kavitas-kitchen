import { useState, useEffect } from 'react';
import toast from 'react-hot-toast';
import { adminAPI } from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import './AdminLayout.css';
import './AdminExtra.css';

export default function AdminUsers() {
  const { user: currentUser } = useAuth();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toggling, setToggling] = useState(null);

  useEffect(() => {
    adminAPI.getUsers().then(({ data }) => setUsers(data.users)).finally(() => setLoading(false));
  }, []);

  const handleToggleAdmin = async (userId, name, isAdmin) => {
    if (userId === currentUser._id) { toast.error("You can't change your own admin status"); return; }
    if (!window.confirm(`${isAdmin ? 'Remove' : 'Grant'} admin privileges for ${name}?`)) return;
    setToggling(userId);
    try {
      const { data } = await adminAPI.toggleAdmin(userId);
      setUsers(prev => prev.map(u => u._id === userId ? { ...u, isAdmin: data.user.isAdmin } : u));
      toast.success(data.message);
    } catch {
      toast.error('Failed to update user');
    } finally {
      setToggling(null);
    }
  };

  if (loading) return <div className="loading-center"><div className="spinner" /></div>;

  return (
    <div className="animate-fadeIn">
      <div className="admin-page-header">
        <h1>Users</h1>
        <div className="stat-badge">Total: {users.length}</div>
      </div>

      <div className="admin-card">
        <div className="admin-card-header">
          <h3>All Registered Users</h3>
        </div>
        <div className="admin-table-wrap">
          <table className="admin-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Joined</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u, i) => (
                <tr key={u._id}>
                  <td style={{ color: 'var(--text-light)', fontSize: '0.82rem' }}>{i + 1}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <div style={{
                        width: 32, height: 32, borderRadius: '50%',
                        background: u.isAdmin ? 'var(--primary)' : 'var(--accent)',
                        color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
                        fontWeight: 700, fontSize: '0.85rem', flexShrink: 0
                      }}>
                        {u.name.charAt(0).toUpperCase()}
                      </div>
                      <span style={{ fontWeight: 600 }}>{u.name}{u._id === currentUser._id && ' (You)'}</span>
                    </div>
                  </td>
                  <td style={{ color: 'var(--text-muted)' }}>{u.email}</td>
                  <td>
                    <span className={`badge ${u.isAdmin ? 'badge-primary' : 'badge-gray'}`}>
                      {u.isAdmin ? '⚙️ Admin' : '👤 Customer'}
                    </span>
                  </td>
                  <td style={{ color: 'var(--text-muted)', fontSize: '0.82rem' }}>
                    {new Date(u.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                  </td>
                  <td>
                    {u._id !== currentUser._id && (
                      <button
                        className={`btn btn-sm ${u.isAdmin ? 'btn-secondary' : 'btn-primary'}`}
                        onClick={() => handleToggleAdmin(u._id, u.name, u.isAdmin)}
                        disabled={toggling === u._id}
                      >
                        {toggling === u._id ? '...' : u.isAdmin ? 'Remove Admin' : 'Make Admin'}
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
