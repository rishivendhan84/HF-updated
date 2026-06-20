import { Link } from 'react-router-dom';
import api from '../api/client.js';
import useFetch from '../hooks/useFetch.js';

export default function RealWeddings() {
  const { data: weddings, loading } = useFetch(() => api.getRealWeddings(), []);

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <span className="eyebrow">Real weddings</span>
          <h1>Stories from real Chennai couples</h1>
          <p>Get inspired by real celebrations — and discover the vendors who made them happen.</p>
        </div>
      </div>

      {loading ? (
        <div className="grid cols-2">
          {Array.from({ length: 4 }).map((_, i) => (<div key={i} className="skeleton" style={{ height: 340, borderRadius: 22 }} />))}
        </div>
      ) : (
        <div className="grid cols-2">
          {(weddings || []).map((w) => (
            <Link key={w.slug} to={`/real-weddings/${w.slug}`} className="wcard wcard--lg card">
              <div className="wcard__media">
                <img src={w.coverImage} alt={w.title} loading="lazy" />
                <span className="wcard__couple">{w.couple}</span>
              </div>
              <div className="wcard__body">
                <h3>{w.title}</h3>
                <p className="muted">{w.venueName} · {w.city}</p>
                <div className="wcard__tags">
                  {(w.tags || []).slice(0, 3).map((t) => (<span key={t} className="tag tag--sm">{t}</span>))}
                </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
