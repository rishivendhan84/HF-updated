import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Heart } from 'lucide-react';
import api from '../api/client.js';
import useFetch from '../hooks/useFetch.js';

export default function RealWeddingDetail() {
  const { slug } = useParams();
  const { data: w, loading, error } = useFetch(() => api.getRealWedding(slug), [slug]);
  const [lightbox, setLightbox] = useState(null);

  if (loading) return <div className="container section"><div className="skeleton" style={{ height: 420, borderRadius: 22 }} /></div>;
  if (error || !w) {
    return (
      <div className="container section center">
        <h2>Story not found</h2>
        <Link to="/real-weddings" className="btn btn-primary mt-16">Back to real weddings</Link>
      </div>
    );
  }

  return (
    <div className="story">
      <div className="story__hero">
        <img src={w.coverImage} alt={w.title} />
        <div className="story__hero-overlay">
          <div className="container">
            <span className="badge badge-gold"><Heart size={13} /> Real Wedding</span>
            <h1>{w.title}</h1>
            <p><MapPin size={16} /> {w.venueName} · {w.city}</p>
          </div>
        </div>
      </div>

      <div className="container story__body">
        <div className="story__couple">{w.couple}</div>
        <p className="story__text lead">{w.story}</p>

        {w.tags?.length > 0 && (
          <div className="wcard__tags story__tags">
            {w.tags.map((t) => (<span key={t} className="tag">{t}</span>))}
          </div>
        )}

        {w.gallery?.length > 0 && (
          <div className="story__gallery">
            {w.gallery.map((src, i) => (
              <button key={i} className="story__gallery-item" onClick={() => setLightbox(src)}>
                <img src={src} alt={`${w.title} ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        )}

        {w.featuredVendors?.length > 0 && (
          <div className="story__vendors card">
            <h3>Vendors who made it happen</h3>
            <div className="wcard__tags">
              {w.featuredVendors.map((v) => (<span key={v} className="tag">{v}</span>))}
            </div>
            <Link to="/vendors" className="btn btn-primary mt-16">Find vendors like these</Link>
          </div>
        )}
      </div>

      {lightbox && (
        <div className="lightbox" onClick={() => setLightbox(null)}>
          <img src={lightbox} alt="" />
        </div>
      )}
    </div>
  );
}
