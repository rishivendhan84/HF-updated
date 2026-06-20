import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  MapPin, BadgeCheck, Phone, Globe, Mail, Heart, Check, Users, Share2, Star,
} from 'lucide-react';
import api from '../api/client.js';
import useFetch from '../hooks/useFetch.js';
import StarRating from '../components/StarRating.jsx';
import EnquiryForm from '../components/EnquiryForm.jsx';
import ReviewForm from '../components/ReviewForm.jsx';
import VendorCard from '../components/VendorCard.jsx';
import Modal from '../components/Modal.jsx';
import { formatINR } from '../utils/format.js';
import { timeAgo } from '../utils/format.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';

export default function VendorDetail() {
  const { slug } = useParams();
  const { data: vendor, loading, error } = useFetch(() => api.getVendor(slug), [slug]);
  const [activeImg, setActiveImg] = useState(0);
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [reviews, setReviews] = useState(null);
  const { isShortlisted, toggleShortlist } = useAuth();
  const toast = useToast();

  if (loading) return <div className="container section"><div className="skeleton" style={{ height: 420, borderRadius: 22 }} /></div>;
  if (error || !vendor) {
    return (
      <div className="container section center">
        <h2>Vendor not found</h2>
        <p className="muted">{error || 'This listing may have been removed.'}</p>
        <Link to="/vendors" className="btn btn-primary mt-16">Back to vendors</Link>
      </div>
    );
  }

  const list = reviews ?? vendor.reviews ?? [];
  const saved = isShortlisted(vendor._id);
  const gallery = [vendor.coverImage, ...(vendor.gallery || [])].filter(Boolean);

  const share = async () => {
    try {
      if (navigator.share) await navigator.share({ title: vendor.name, url: window.location.href });
      else {
        await navigator.clipboard.writeText(window.location.href);
        toast.success('Link copied to clipboard');
      }
    } catch { /* user cancelled */ }
  };

  return (
    <div className="detail">
      {/* Breadcrumbs */}
      <div className="container">
        <nav className="crumbs detail__crumbs">
          <Link to="/">Home</Link> <span>/</span>
          <Link to={`/vendors?category=${vendor.categorySlug}`}>{vendor.category?.name || 'Vendors'}</Link> <span>/</span>
          <span className="crumbs__current">{vendor.name}</span>
        </nav>
      </div>

      {/* Gallery */}
      <div className="container">
        <div className="gallery">
          <div className="gallery__main">
            <img src={gallery[activeImg]} alt={vendor.name} />
            {vendor.featured && <span className="gallery__ribbon">Featured</span>}
          </div>
          <div className="gallery__thumbs">
            {gallery.slice(0, 5).map((src, i) => (
              <button key={i} className={`gallery__thumb ${i === activeImg ? 'active' : ''}`} onClick={() => setActiveImg(i)}>
                <img src={src} alt={`${vendor.name} ${i + 1}`} loading="lazy" />
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Header row */}
      <div className="container detail__layout">
        <div className="detail__main">
          <div className="detail__titlebar">
            <div>
              <div className="detail__meta">
                <span className="badge">{vendor.category?.icon} {vendor.category?.name}</span>
                {vendor.verified && <span className="badge badge-verified"><BadgeCheck size={14} /> Verified</span>}
              </div>
              <h1>{vendor.name}</h1>
              <div className="detail__sub">
                <StarRating value={vendor.rating} showNumber count={vendor.reviewCount} />
                <span className="detail__loc"><MapPin size={15} /> {vendor.area}, {vendor.city}</span>
              </div>
            </div>
            <div className="detail__title-actions">
              <button className={`iconbtn ${saved ? 'on' : ''}`} onClick={() => toggleShortlist(vendor._id)} aria-label="Shortlist">
                <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
              </button>
              <button className="iconbtn" onClick={share} aria-label="Share"><Share2 size={18} /></button>
            </div>
          </div>

          {/* About */}
          <section className="detail__block">
            <h2>About</h2>
            <p>{vendor.about}</p>
            {(vendor.capacityMin || vendor.capacityMax) && (
              <p className="detail__capacity"><Users size={16} /> Accommodates {vendor.capacityMin}–{vendor.capacityMax} guests</p>
            )}
          </section>

          {/* Highlights */}
          {vendor.highlights?.length > 0 && (
            <section className="detail__block">
              <h2>Highlights</h2>
              <ul className="checklist">
                {vendor.highlights.map((h) => (
                  <li key={h}><Check size={16} /> {h}</li>
                ))}
              </ul>
            </section>
          )}

          {/* Services */}
          {vendor.services?.length > 0 && (
            <section className="detail__block">
              <h2>Services offered</h2>
              <div className="tagcloud">
                {vendor.services.map((s) => (<span key={s} className="tag">{s}</span>))}
              </div>
            </section>
          )}

          {/* Packages */}
          {vendor.packages?.length > 0 && (
            <section className="detail__block">
              <h2>Packages</h2>
              <div className="packages">
                {vendor.packages.map((p, i) => (
                  <div className={`package ${i === 1 ? 'package--popular' : ''}`} key={p.name}>
                    {i === 1 && <span className="package__tag">Most popular</span>}
                    <h3>{p.name}</h3>
                    <div className="package__price">{formatINR(p.price)} <small>/ {p.unit}</small></div>
                    <ul className="checklist">
                      {p.includes.map((inc) => (<li key={inc}><Check size={15} /> {inc}</li>))}
                    </ul>
                    <button className="btn btn-outline btn-block" onClick={() => setEnquiryOpen(true)}>Enquire</button>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Reviews */}
          <section className="detail__block" id="reviews">
            <div className="reviews__head">
              <h2>Reviews</h2>
              <div className="reviews__summary">
                <span className="reviews__big">{vendor.rating.toFixed(1)}</span>
                <div>
                  <StarRating value={vendor.rating} />
                  <span className="muted">{vendor.reviewCount} reviews</span>
                </div>
              </div>
            </div>

            <div className="reviews__list">
              {list.length === 0 && <p className="muted">No reviews yet — be the first!</p>}
              {list.map((r) => (
                <div className="review" key={r._id || r.body + r.authorName}>
                  <div className="review__avatar">{r.authorName.charAt(0)}</div>
                  <div className="review__body">
                    <div className="review__top">
                      <strong>{r.authorName}</strong>
                      <span className="review__stars">
                        {Array.from({ length: r.rating }).map((_, i) => <Star key={i} size={13} fill="currentColor" className="star--on" />)}
                      </span>
                    </div>
                    {r.title && <p className="review__title">{r.title}</p>}
                    <p>{r.body}</p>
                    {r.createdAt && <span className="review__date muted">{timeAgo(r.createdAt)}</span>}
                  </div>
                </div>
              ))}
            </div>

            <ReviewForm
              vendorId={vendor._id}
              onAdded={(review) => setReviews([review, ...list])}
            />
          </section>
        </div>

        {/* Sticky enquiry sidebar */}
        <aside className="detail__aside">
          <div className="bookcard card">
            <span className="muted">Starting from</span>
            <div className="bookcard__price">{formatINR(vendor.startingPrice)} <small>/ {vendor.priceUnit}</small></div>
            <button className="btn btn-primary btn-block" onClick={() => setEnquiryOpen(true)}>Send enquiry</button>
            <button className={`btn btn-block ${saved ? 'btn-ghost' : 'btn-outline'} mt-8`} onClick={() => toggleShortlist(vendor._id)}>
              <Heart size={16} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Shortlisted' : 'Add to shortlist'}
            </button>

            <div className="bookcard__contact">
              {vendor.phone && <a href={`tel:${vendor.phone}`}><Phone size={16} /> {vendor.phone}</a>}
              {vendor.email && <a href={`mailto:${vendor.email}`}><Mail size={16} /> {vendor.email}</a>}
              {vendor.website && <a href={vendor.website} target="_blank" rel="noreferrer"><Globe size={16} /> Visit website</a>}
              <span><MapPin size={16} /> {vendor.address}</span>
            </div>
          </div>
        </aside>
      </div>

      {/* Similar vendors */}
      {vendor.similar?.length > 0 && (
        <section className="section">
          <div className="container">
            <div className="section-head"><div><span className="eyebrow">You may also like</span><h2>Similar vendors</h2></div></div>
            <div className="grid cols-4">
              {vendor.similar.map((v) => (<VendorCard key={v._id} vendor={v} />))}
            </div>
          </div>
        </section>
      )}

      {/* Sticky mobile CTA */}
      <div className="detail__mobilebar">
        <div>
          <span className="muted">From</span>
          <strong>{formatINR(vendor.startingPrice)}</strong>
        </div>
        <button className="btn btn-primary" onClick={() => setEnquiryOpen(true)}>Send enquiry</button>
      </div>

      <Modal open={enquiryOpen} onClose={() => setEnquiryOpen(false)} title={`Enquire with ${vendor.name}`}>
        <EnquiryForm vendor={vendor} onSuccess={() => setEnquiryOpen(false)} />
      </Modal>
    </div>
  );
}
