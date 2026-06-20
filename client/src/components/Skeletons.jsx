export function VendorCardSkeleton() {
  return (
    <div className="card vcard">
      <div className="skeleton" style={{ aspectRatio: '4 / 3' }} />
      <div className="vcard__body">
        <div className="skeleton" style={{ height: 14, width: '40%' }} />
        <div className="skeleton" style={{ height: 22, width: '80%', marginTop: 12 }} />
        <div className="skeleton" style={{ height: 14, width: '55%', marginTop: 10 }} />
        <div className="skeleton" style={{ height: 18, width: '45%', marginTop: 18 }} />
      </div>
    </div>
  );
}

export function VendorGridSkeleton({ count = 8 }) {
  return (
    <div className="grid cols-4">
      {Array.from({ length: count }).map((_, i) => (
        <VendorCardSkeleton key={i} />
      ))}
    </div>
  );
}
