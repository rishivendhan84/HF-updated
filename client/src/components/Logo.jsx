// The Happy wordmark + heart glyph.
export default function Logo({ light = false }) {
  return (
    <span className={`logo ${light ? 'logo--light' : ''}`}>
      <svg width="30" height="30" viewBox="0 0 32 32" aria-hidden="true" className="logo__mark">
        <rect width="32" height="32" rx="9" fill="var(--berry-600)" />
        <path
          d="M16 24.5s-7.2-4.4-7.2-9.6A3.9 3.9 0 0 1 16 11a3.9 3.9 0 0 1 7.2 3.9c0 5.2-7.2 9.6-7.2 9.6z"
          fill="var(--gold-400)"
        />
      </svg>
      <span className="logo__text">
        Happy<span className="logo__dot">.</span>
      </span>
    </span>
  );
}
