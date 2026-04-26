import { Link } from 'react-router-dom';
import './Footer.css';

const CATEGORIES = ['achar', 'papad', 'mathari', 'sev', 'bhujia', 'laddoos', 'barfi', 'khakra'];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__wave">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none">
          <path d="M0 60L60 50C120 40 240 20 360 15C480 10 600 20 720 27.5C840 35 960 40 1080 37.5C1200 35 1320 25 1380 20L1440 15V60H0Z" fill="#2c1810"/>
        </svg>
      </div>
      <div className="footer__body">
        <div className="container">
          <div className="footer__grid">
            {/* Brand */}
            <div className="footer__brand">
              <div className="footer__logo">
                <span>🍜</span>
                <div>
                  <p className="footer__logo-name">Kavita's Kitchen</p>
                  <p className="footer__logo-tag">Ghar ka swad, dil se banaya</p>
                </div>
              </div>
              <p className="footer__desc">
                Authentic homemade Indian snacks and sweets, crafted with love using traditional recipes passed down through generations.
              </p>
              <div className="footer__social">
                <a href="#" aria-label="Instagram" className="footer__social-btn">📸</a>
                <a href="#" aria-label="Facebook" className="footer__social-btn">👍</a>
                <a href="#" aria-label="WhatsApp" className="footer__social-btn">💬</a>
              </div>
            </div>

            {/* Categories */}
            <div>
              <h4 className="footer__heading">Shop By Category</h4>
              <ul className="footer__links">
                {CATEGORIES.map((cat) => (
                  <li key={cat}>
                    <Link to={`/products?category=${cat}`} className="footer__link">
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quick links */}
            <div>
              <h4 className="footer__heading">Quick Links</h4>
              <ul className="footer__links">
                <li><Link to="/" className="footer__link">Home</Link></li>
                <li><Link to="/products" className="footer__link">All Products</Link></li>
                <li><Link to="/orders" className="footer__link">My Orders</Link></li>
                <li><Link to="/wishlist" className="footer__link">Wishlist</Link></li>
                <li><Link to="/profile" className="footer__link">My Profile</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div>
              <h4 className="footer__heading">Contact Us</h4>
              <ul className="footer__contact">
                <li>📍 Bhopal, Madhya Pradesh</li>
                <li>📞 +91 98765 43210</li>
                <li>✉️ hello@kavitaskitchen.in</li>
                <li>⏰ Mon–Sat, 9am – 7pm</li>
              </ul>
              <div className="footer__payment-icons">
                <span className="footer__pay-badge">Razorpay</span>
                <span className="footer__pay-badge">UPI</span>
                <span className="footer__pay-badge">Cards</span>
              </div>
            </div>
          </div>

          <div className="footer__bottom">
            <p>© {new Date().getFullYear()} Kavita's Kitchen. All rights reserved. Made with ❤️ in India.</p>
            <p>🔒 Secure Payments &nbsp;|&nbsp; 🚚 Fast Delivery &nbsp;|&nbsp; ✅ Quality Guaranteed</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
