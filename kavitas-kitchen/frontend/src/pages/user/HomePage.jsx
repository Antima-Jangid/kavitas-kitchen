import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { productAPI } from '../../services/api';
import ProductCard from '../../components/common/ProductCard';
import './HomePage.css';

const CATEGORIES = [
  { name: 'Achar', emoji: '🥭', slug: 'achar', desc: 'Tangy pickles' },
  { name: 'Laddoos', emoji: '🟡', slug: 'laddoos', desc: 'Festive sweets' },
  { name: 'Bhujia & Sev', emoji: '🌾', slug: 'bhujia', desc: 'Crispy namkeen' },
  { name: 'Barfi', emoji: '🍬', slug: 'barfi', desc: 'Milk sweets' },
  { name: 'Papad', emoji: '🫓', slug: 'papad', desc: 'Sun-dried delights' },
  { name: 'Khakra', emoji: '🥨', slug: 'khakra', desc: 'Crispy flatbread' },
  { name: 'Gujiya', emoji: '🥟', slug: 'gujiya', desc: 'Festive pastries' },
  { name: 'Chivda', emoji: '🍿', slug: 'chivda', desc: 'Flattened rice mix' },
];

const TESTIMONIALS = [
  { name: 'Priya Sharma', city: 'Bhopal', text: 'The achar is exactly like my nani used to make. Absolutely authentic!', stars: 5 },
  { name: 'Ravi Gupta', city: 'Indore', text: "Ordered laddoos for Diwali – everyone loved them. Will order again!", stars: 5 },
  { name: 'Meera Joshi', city: 'Delhi', text: 'Finally found real Rajasthani bhujia. Fast delivery, great packaging.', stars: 5 },
];

export default function HomePage() {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productAPI.getFeatured()
      .then(({ data }) => setFeatured(data.products))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="home">
      {/* ── Hero ── */}
      <section className="hero">
        <div className="hero__bg-pattern" />
        <div className="container hero__content">
          <div className="hero__text animate-fadeIn">
            <span className="hero__eyebrow">🏠 Homemade with love</span>
            <h1 className="hero__title">
              Authentic Indian
              <em> Snacks & Sweets</em>
              <br />delivered to your door
            </h1>
            <p className="hero__desc">
              Handcrafted by Kavita herself using generations-old recipes. No preservatives, no shortcuts — just pure, honest flavor.
            </p>
            <div className="hero__ctas">
              <Link to="/products" className="btn btn-primary btn-lg">
                🛒 Shop Now
              </Link>
              <Link to="/products?category=laddoos" className="btn btn-secondary btn-lg">
                🟡 See Sweets
              </Link>
            </div>
            <div className="hero__stats">
              <div className="hero__stat"><strong>2000+</strong><span>Happy Customers</span></div>
              <div className="hero__stat-divider" />
              <div className="hero__stat"><strong>50+</strong><span>Products</span></div>
              <div className="hero__stat-divider" />
              <div className="hero__stat"><strong>15+</strong><span>Categories</span></div>
            </div>
          </div>
          <div className="hero__image-wrap animate-fadeIn" style={{ animationDelay: '0.2s' }}>
            <div className="hero__image-card">
              <img
                src="https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600&q=80"
                alt="Indian sweets and snacks"
                className="hero__image"
              />
              <div className="hero__image-badge">
                <span>⭐ 4.9</span>
                <span>Rated by customers</span>
              </div>
            </div>
            <div className="hero__floating-card hero__floating-card--1">
              <span>🚚</span>
              <div>
                <p>Free Delivery</p>
                <small>Above ₹499</small>
              </div>
            </div>
            <div className="hero__floating-card hero__floating-card--2">
              <span>🏠</span>
              <div>
                <p>100% Homemade</p>
                <small>No preservatives</small>
              </div>
            </div>
          </div>
        </div>

        {/* Marquee banner */}
        <div className="hero__marquee">
          <div className="hero__marquee-inner">
            {['🥭 Achar', '🟡 Laddoos', '🌾 Bhujia', '🍬 Barfi', '🥟 Gujiya', '🫓 Papad', '🍿 Chivda', '🥨 Khakra', '🌶 Namak Pare', '🎊 Festive Specials'].map((t, i) => (
              <span key={i} className="hero__marquee-item">{t}</span>
            ))}
            {['🥭 Achar', '🟡 Laddoos', '🌾 Bhujia', '🍬 Barfi', '🥟 Gujiya', '🫓 Papad', '🍿 Chivda', '🥨 Khakra'].map((t, i) => (
              <span key={`d-${i}`} className="hero__marquee-item">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section className="section categories-section">
        <div className="container">
          <div className="section-header">
            <h2>Shop by Category</h2>
            <p>From tangy pickles to festive sweets — find your favourite</p>
          </div>
          <div className="categories-grid">
            {CATEGORIES.map((cat) => (
              <Link to={`/products?category=${cat.slug}`} key={cat.slug} className="category-card">
                <div className="category-card__emoji">{cat.emoji}</div>
                <h4 className="category-card__name">{cat.name}</h4>
                <p className="category-card__desc">{cat.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features Banner ── */}
      <section className="features-banner">
        <div className="container features-grid">
          {[
            { icon: '🏠', title: 'Homemade', desc: 'Crafted fresh in Kavita\'s kitchen' },
            { icon: '🚚', title: 'Fast Delivery', desc: 'Delivered within 3-5 business days' },
            { icon: '🌿', title: 'No Preservatives', desc: 'Only natural ingredients used' },
            { icon: '🔒', title: 'Secure Payments', desc: 'Safe checkout via Razorpay' },
          ].map((f) => (
            <div key={f.title} className="feature-item">
              <span className="feature-item__icon">{f.icon}</span>
              <div>
                <h4>{f.title}</h4>
                <p>{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2>⭐ Featured Picks</h2>
            <p>Customer favourites — handpicked by Kavita ji</p>
          </div>
          {loading ? (
            <div className="loading-center"><div className="spinner" /></div>
          ) : featured.length > 0 ? (
            <>
              <div className="grid-products">
                {featured.slice(0, 8).map((p) => <ProductCard key={p._id} product={p} />)}
              </div>
              <div style={{ textAlign: 'center', marginTop: 40 }}>
                <Link to="/products" className="btn btn-secondary btn-lg">View All Products →</Link>
              </div>
            </>
          ) : (
            <div className="empty-state">
              <div className="icon">🍜</div>
              <h3>Products coming soon!</h3>
              <p>Check back later for our delicious products.</p>
            </div>
          )}
        </div>
      </section>

      {/* ── Testimonials ── */}
      <section className="section testimonials-section">
        <div className="container">
          <div className="section-header">
            <h2>💬 What Customers Say</h2>
            <p>Real reviews from real food lovers</p>
          </div>
          <div className="testimonials-grid">
            {TESTIMONIALS.map((t) => (
              <div key={t.name} className="testimonial-card">
                <div className="testimonial-stars">{'★'.repeat(t.stars)}</div>
                <p className="testimonial-text">"{t.text}"</p>
                <div className="testimonial-author">
                  <div className="testimonial-avatar">{t.name.charAt(0)}</div>
                  <div>
                    <strong>{t.name}</strong>
                    <span>{t.city}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Banner ── */}
      <section className="cta-section">
        <div className="container cta-content">
          <div>
            <h2>🎊 Festive Orders Welcome!</h2>
            <p>Planning for Diwali, Holi, or a family event? Contact us for bulk orders.</p>
          </div>
          <div className="cta-actions">
            <Link to="/products" className="btn btn-primary btn-lg">Order Now</Link>
            <a href="tel:+919876543210" className="btn btn-secondary btn-lg">📞 Call Us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
