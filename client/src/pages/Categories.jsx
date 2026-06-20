import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import api from '../api/client.js';
import useFetch from '../hooks/useFetch.js';

export default function Categories() {
  const { data: categories, loading } = useFetch(() => api.getCategories(), []);

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <span className="eyebrow">Explore</span>
          <h1>Wedding vendor categories</h1>
          <p>From the venue to the very last detail — find every vendor you need for your Chennai wedding.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid cols-3">
          {Array.from({ length: 9 }).map((_, i) => (<div key={i} className="skeleton" style={{ height: 200, borderRadius: 22 }} />))}
        </div>
      ) : (
        <div className="grid cols-3">
          {(categories || []).map((c) => (
            <Link key={c.slug} to={`/vendors?category=${c.slug}`} className="catbig card">
              <span className="catbig__icon">{c.icon}</span>
              <div className="catbig__body">
                <h3>{c.name}</h3>
                <p className="muted">{c.tagline}</p>
                <span className="catbig__count">{c.vendorCount} vendors in Chennai</span>
              </div>
              <ArrowRight size={20} className="catbig__arrow" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
