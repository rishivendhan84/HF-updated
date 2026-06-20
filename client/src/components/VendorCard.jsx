import { Link } from 'react-router-dom';
import { Heart, MapPin, BadgeCheck } from 'lucide-react';
import StarRating from './StarRating.jsx';
import { formatPriceShort } from '../utils/format.js';
import { useAuth } from '../context/AuthContext.jsx';

export default function VendorCard({ vendor }) {
  const { isShortlisted, toggleShortlist } = useAuth();
  const saved = isShortlisted(vendor._id);

  const onHeart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleShortlist(vendor._id);
  };

  return (
    <Link to={`/vendors/${vendor.slug}`} className="vcard card">
      <div className="vcard__media">
        <img src={vendor.coverImage} alt={vendor.name} loading="lazy" />
        {vendor.featured && <span className="vcard__ribbon">Featured</span>}
        <button
          className={`vcard__heart ${saved ? 'on' : ''}`}
          onClick={onHeart}
          aria-label={saved ? 'Remove from shortlist' : 'Add to shortlist'}
        >
          <Heart size={18} fill={saved ? 'currentColor' : 'none'} />
        </button>
      </div>

      <div className="vcard__body">
        <div className="vcard__top">
          <StarRating value={vendor.rating} count={vendor.reviewCount} />
          {vendor.verified && (
            <span className="vcard__verified" title="Verified vendor">
              <BadgeCheck size={15} /> Verified
            </span>
          )}
        </div>

        <h3 className="vcard__name">{vendor.name}</h3>
        <p className="vcard__loc">
          <MapPin size={14} /> {vendor.area}, {vendor.city}
        </p>

        <div className="vcard__foot">
          <span className="price">
            {formatPriceShort(vendor.startingPrice)} <small>/ {vendor.priceUnit}</small>
          </span>
          <span className="vcard__tier">{vendor.priceTier}</span>
        </div>
      </div>
    </Link>
  );
}
