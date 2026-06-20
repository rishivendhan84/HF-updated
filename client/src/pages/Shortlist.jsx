import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import api from '../api/client.js';
import VendorCard from '../components/VendorCard.jsx';
import EmptyState from '../components/EmptyState.jsx';
import { VendorGridSkeleton } from '../components/Skeletons.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Shortlist() {
  const { user, shortlist } = useAuth();
  const [vendors, setVendors] = useState(null);
  const [loading, setLoading] = useState(true);

  const ids = [...shortlist];

  useEffect(() => {
    let alive = true;
    setLoading(true);

    async function load() {
      if (ids.length === 0) {
        if (alive) { setVendors([]); setLoading(false); }
        return;
      }
      try {
        if (user) {
          const list = await api.getShortlist();
          if (alive) setVendors(list);
        } else {
          // Guest: we only have ids in localStorage, so fetch the full list and filter.
          const { items } = await api.getVendors({ limit: 48 });
          // also pull more pages if needed
          let all = items;
          if (all.length < 48) {
            // single page is enough for a demo dataset
          }
          if (alive) setVendors(all.filter((v) => shortlist.has(String(v._id))));
        }
      } catch {
        if (alive) setVendors([]);
      } finally {
        if (alive) setLoading(false);
      }
    }
    load();
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, ids.join(',')]);

  return (
    <div className="container section">
      <div className="section-head">
        <div>
          <span className="eyebrow">Your picks</span>
          <h1>My shortlist</h1>
          <p>{user ? 'Saved to your account.' : 'Saved on this device. Sign in to keep them everywhere.'}</p>
        </div>
      </div>

      {loading ? (
        <VendorGridSkeleton count={4} />
      ) : vendors?.length ? (
        <div className="grid cols-4">
          {vendors.map((v) => (<VendorCard key={v._id} vendor={v} />))}
        </div>
      ) : (
        <EmptyState
          icon={Heart}
          title="Your shortlist is empty"
          message="Tap the heart on any vendor to save them here for easy comparison."
          action={<Link to="/vendors" className="btn btn-primary mt-16">Browse vendors</Link>}
        />
      )}
    </div>
  );
}
