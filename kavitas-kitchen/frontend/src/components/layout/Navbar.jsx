import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import './Navbar.css';

export default function Navbar() {
  const { user, logout } = useAuth();
  const { cartCount, setIsCartOpen } = useCart();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLogout = () => {
    logout();
    setDropOpen(false);
    navigate('/');
  };

  return (
    <header className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="container navbar__inner">
        {/* Logo */}
        <Link to="/" className="navbar__logo">
          <span className="navbar__logo-icon">🍜</span>
          <div>
            <span className="navbar__logo-name">Kavita's Kitchen</span>
            <span className="navbar__logo-tagline">Ghar ka swad</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="navbar__links">
          <NavLink to="/" end className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>Home</NavLink>
          <NavLink to="/products" className={({ isActive }) => isActive ? 'navbar__link active' : 'navbar__link'}>Shop</NavLink>
          {user?.isAdmin && (
            <NavLink to="/admin" className="navbar__link navbar__link--admin">⚙ Admin</NavLink>
          )}
        </nav>

        {/* Actions */}
        <div className="navbar__actions">
          {/* Cart button */}
          <button className="navbar__icon-btn" onClick={() => setIsCartOpen(true)} aria-label="Cart">
            🛒
            {cartCount > 0 && <span className="navbar__badge">{cartCount}</span>}
          </button>

          {/* Wishlist */}
          {user && (
            <Link to="/wishlist" className="navbar__icon-btn" aria-label="Wishlist">
              ♡
            </Link>
          )}

          {/* User menu */}
          {user ? (
            <div className="navbar__user" onMouseLeave={() => setDropOpen(false)}>
              <button
                className="navbar__user-btn"
                onClick={() => setDropOpen(!dropOpen)}
              >
                <span className="navbar__avatar">{user.name.charAt(0).toUpperCase()}</span>
                <span className="navbar__user-name">{user.name.split(' ')[0]}</span>
                <span style={{ fontSize: '0.7rem' }}>▼</span>
              </button>
              {dropOpen && (
                <div className="navbar__dropdown">
                  <Link to="/profile" className="navbar__dropdown-item" onClick={() => setDropOpen(false)}>👤 Profile</Link>
                  <Link to="/orders" className="navbar__dropdown-item" onClick={() => setDropOpen(false)}>📦 My Orders</Link>
                  {user.isAdmin && (
                    <Link to="/admin" className="navbar__dropdown-item" onClick={() => setDropOpen(false)}>⚙ Admin Panel</Link>
                  )}
                  <hr className="navbar__dropdown-divider" />
                  <button className="navbar__dropdown-item navbar__dropdown-item--danger" onClick={handleLogout}>🚪 Logout</button>
                </div>
              )}
            </div>
          ) : (
            <div className="navbar__auth">
              <Link to="/login" className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button className="navbar__hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="navbar__mobile-menu">
          <NavLink to="/" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">Home</NavLink>
          <NavLink to="/products" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">Shop</NavLink>
          {user && <NavLink to="/orders" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">My Orders</NavLink>}
          {user && <NavLink to="/wishlist" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">Wishlist</NavLink>}
          {user?.isAdmin && <NavLink to="/admin" onClick={() => setMenuOpen(false)} className="navbar__mobile-link">Admin Panel</NavLink>}
          {user ? (
            <button onClick={() => { handleLogout(); setMenuOpen(false); }} className="navbar__mobile-link navbar__mobile-logout">Logout</button>
          ) : (
            <div style={{ display: 'flex', gap: 12, padding: '12px 20px' }}>
              <Link to="/login" onClick={() => setMenuOpen(false)} className="btn btn-secondary btn-sm">Login</Link>
              <Link to="/register" onClick={() => setMenuOpen(false)} className="btn btn-primary btn-sm">Sign Up</Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
