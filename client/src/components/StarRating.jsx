import { Star } from 'lucide-react';

// Read-only star rating (supports halves visually via fill rounding).
export default function StarRating({ value = 0, size = 15, showNumber = false, count }) {
  const rounded = Math.round(value);
  return (
    <span className="stars" aria-label={`${value} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star
          key={i}
          size={size}
          className={i <= rounded ? 'star star--on' : 'star'}
          fill={i <= rounded ? 'currentColor' : 'none'}
        />
      ))}
      {showNumber && <strong className="stars__num">{value.toFixed(1)}</strong>}
      {count != null && <span className="stars__count">({count})</span>}
    </span>
  );
}
