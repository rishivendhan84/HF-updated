import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, ArrowRight, Sparkles, ShieldCheck, HeartHandshake, Wallet, Quote } from 'lucide-react';
import useFetch from '../hooks/useFetch.js';
import api from '../api/client.js';
import VendorCard from '../components/VendorCard.jsx';
import { VendorGridSkeleton } from '../components/Skeletons.jsx';

const POPULAR = ['Venues', 'Photographers', 'Bridal Makeup', 'Decor', 'Caterers'];
const POPULAR_SLUGS = { Venues: 'venues', Photographers: 'photographers', 'Bridal Makeup': 'makeup', Decor: 'decor', Caterers: 'catering' };

export default function Home() {
  const navigate = useNavigate();
  const [q, setQ] = useState('');

  const { data: categories } = useFetch(() => api.getCategories(), []);
  const { data: featured, loading: loadingFeatured } = useFetch(() => api.getFeaturedVendors(8), []);
  const { data: weddings } = useFetch(() => api.getRealWeddings(), []);

  const onSearch = (e) => {
    e.preventDefault();
    navigate(`/vendors?q=${encodeURIComponent(q.trim())}`);
  };

  return (
    <div className="home">
      {/* ---------------- HERO ---------------- */}
      <section className="hero">
        <div className="hero__glow" />
        <div className="container hero__inner">
          <span className="badge badge-gold hero__badge">
            <Sparkles size={14} /> Chennai's modern wedding marketplace
          </span>
          <h1 className="hero__title">
            Plan a wedding that feels <em>effortlessly</em> you.
          </h1>
          <p className="lead hero__sub">
            Discover, shortlist and book Chennai's best venues, photographers, makeup artists and
            more — all in one happy place.
          </p>

          <form className="hero__search" onSubmit={onSearch}>
            <Search size={20} className="hero__search-icon" />
            <input
              className="hero__search-input"
              placeholder="Search venues, photographers, makeup artists…"
              value={q}
              onChange={(e) => setQ(e.target.value)}
            />
            <button className="btn btn-primary hero__search-btn">Search</button>
          </form>

          <div className="hero__popular">
            <span className="muted">Popular:</span>
            {POPULAR.map((p) => (
              <Link key={p} to={`/vendors?category=${POPULAR_SLUGS[p]}`} className="hero__pill">
                {p}
              </Link>
            ))}
          </div>

          <div className="hero__stats">
            <div><strong>{categories?.reduce((a, c) => a + (c.vendorCount || 0), 0) || '90+'}</strong><span>Vendors</span></div>
            <div><strong>{categories?.length || 12}</strong><span>Categories</span></div>
            <div><strong>20+</strong><span>Chennai areas</span></div>
            <div><strong>4.8★</strong><span>Avg rating</span></div>
          </div>
        </div>
      </section>

      {/* ---------------- CATEGORIES ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Browse by category</span>
              <h2>Everything for your big day</h2>
            </div>
            <Link to="/categories" className="btn btn-outline btn-sm">
              All categories <ArrowRight size={16} />
            </Link>
          </div>

          <div className="cat-strip">
            {(categories || []).slice(0, 12).map((c) => (
              <Link key={c.slug} to={`/vendors?category=${c.slug}`} className="cat-tile">
                <span className="cat-tile__icon">{c.icon}</span>
                <span className="cat-tile__name">{c.name}</span>
                <span className="cat-tile__count">{c.vendorCount} vendors</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- FEATURED VENDORS ---------------- */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Handpicked for you</span>
              <h2>Featured Chennai vendors</h2>
              <p>Loved by couples across the city — verified, reviewed and ready to make your day special.</p>
            </div>
            <Link to="/vendors" className="btn btn-outline btn-sm">
              View all <ArrowRight size={16} />
            </Link>
          </div>

          {loadingFeatured ? (
            <VendorGridSkeleton count={8} />
          ) : (
            <div className="grid cols-4">
              {(featured || []).map((v) => (
                <VendorCard key={v._id} vendor={v} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* ---------------- VALUE PROPS ---------------- */}
      <section className="section">
        <div className="container">
          <div className="section-head center" style={{ justifyContent: 'center' }}>
            <div>
              <span className="eyebrow">Why Happy</span>
              <h2>Wedding planning, minus the chaos</h2>
            </div>
          </div>
          <div className="grid cols-4 values">
            {[
              { icon: ShieldCheck, t: 'Verified vendors', d: 'Every listing is reviewed so you only meet trusted professionals.' },
              { icon: Wallet, t: 'Transparent pricing', d: 'Compare packages and starting prices upfront — no surprises.' },
              { icon: HeartHandshake, t: 'Shortlist & enquire', d: 'Save favourites and send enquiries to multiple vendors in seconds.' },
              { icon: Sparkles, t: 'Real inspiration', d: 'Browse real Chennai weddings to picture your own perfect day.' },
            ].map((v) => (
              <div className="value card" key={v.t}>
                <span className="value__icon"><v.icon size={22} /></span>
                <h3>{v.t}</h3>
                <p className="muted">{v.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- REAL WEDDINGS ---------------- */}
      <section className="section section--tint">
        <div className="container">
          <div className="section-head">
            <div>
              <span className="eyebrow">Real weddings</span>
              <h2>Stories from Chennai couples</h2>
            </div>
            <Link to="/real-weddings" className="btn btn-outline btn-sm">
              See more <ArrowRight size={16} />
            </Link>
          </div>
          <div className="grid cols-3">
            {(weddings || []).slice(0, 3).map((w) => (
              <Link key={w.slug} to={`/real-weddings/${w.slug}`} className="wcard card">
                <div className="wcard__media">
                  <img src={w.coverImage} alt={w.title} loading="lazy" />
                  <span className="wcard__couple">{w.couple}</span>
                </div>
                <div className="wcard__body">
                  <h3>{w.title}</h3>
                  <p className="muted">{w.venueName}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------------- TESTIMONIAL ---------------- */}
      <section className="section">
        <div className="container">
          <div className="testimonial">
            <Quote size={40} className="testimonial__q" />
            <p className="testimonial__text">
              "We found our venue, photographer and makeup artist on Happy in a single weekend. The
              shortlist made it so easy to compare — it genuinely took the stress out of planning."
            </p>
            <div className="testimonial__by">
              <img src="https://picsum.photos/seed/happy-testimonial/80/80" alt="" />
              <div>
                <strong>Divya & Aravind</strong>
                <span className="muted">Married in Nungambakkam, 2025</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------------- CTA ---------------- */}
      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Ready to start planning?</h2>
            <p>Create a free account, build your shortlist, and let the vendors come to you.</p>
          </div>
          <div className="cta__actions">
            <Link to="/vendors" className="btn btn-gold">Browse vendors</Link>
            <Link to="/register" className="btn btn-outline btn--on-dark">Create account</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
