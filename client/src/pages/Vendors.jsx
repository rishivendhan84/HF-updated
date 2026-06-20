import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, SlidersHorizontal, X, ChevronLeft, ChevronRight } from 'lucide-react';
import api from '../api/client.js';
import useFetch from '../hooks/useFetch.js';
import VendorCard from '../components/VendorCard.jsx';
import { VendorGridSkeleton } from '../components/Skeletons.jsx';
import EmptyState from '../components/EmptyState.jsx';

const SORTS = [
  ['featured', 'Recommended'],
  ['rating', 'Top rated'],
  ['price_low', 'Price: low to high'],
  ['price_high', 'Price: high to low'],
  ['newest', 'Newest'],
];

export default function Vendors() {
  const [params, setParams] = useSearchParams();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = params.get('category') || '';
  const area = params.get('area') || '';
  const sort = params.get('sort') || 'featured';
  const minRating = params.get('minRating') || '';
  const maxPrice = params.get('maxPrice') || '';
  const q = params.get('q') || '';
  const page = Number(params.get('page') || 1);

  const [searchText, setSearchText] = useState(q);
  useEffect(() => setSearchText(q), [q]);

  const { data: categories } = useFetch(() => api.getCategories(), []);
  const { data: areas } = useFetch(() => api.getAreas(category), [category]);

  const queryObj = useMemo(
    () => ({ category, area, sort, minRating, maxPrice, q, page, limit: 12 }),
    [category, area, sort, minRating, maxPrice, q, page]
  );

  const { data, loading } = useFetch(() => api.getVendors(queryObj), [JSON.stringify(queryObj)]);

  const update = (patch, { resetPage = true } = {}) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([k, v]) => {
      if (v === '' || v == null) next.delete(k);
      else next.set(k, v);
    });
    if (resetPage) next.delete('page');
    setParams(next);
  };

  const activeCategory = categories?.find((c) => c.slug === category);
  const hasFilters = category || area || minRating || maxPrice || q;

  const onSearchSubmit = (e) => {
    e.preventDefault();
    update({ q: searchText.trim() });
  };

  const title = activeCategory ? activeCategory.name : 'All wedding vendors';
  const subtitle = activeCategory ? activeCategory.description : 'Browse Chennai\'s finest, all in one place.';

  return (
    <div className="listing">
      {/* Page header */}
      <div className="listing__head">
        <div className="container">
          <nav className="crumbs">
            <Link to="/">Home</Link> <span>/</span> <Link to="/vendors">Vendors</Link>
            {activeCategory && (<> <span>/</span> <span className="crumbs__current">{activeCategory.name}</span></>)}
          </nav>
          <h1>{title}</h1>
          <p className="lead">{subtitle}</p>

          <form className="listing__search" onSubmit={onSearchSubmit}>
            <Search size={18} />
            <input
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search by name, area or keyword…"
            />
            {searchText && (
              <button type="button" className="listing__search-clear" onClick={() => { setSearchText(''); update({ q: '' }); }}>
                <X size={16} />
              </button>
            )}
            <button className="btn btn-primary btn-sm">Search</button>
          </form>
        </div>
      </div>

      <div className="container listing__layout">
        {/* ---------------- Sidebar filters ---------------- */}
        <aside className={`filters ${filtersOpen ? 'open' : ''}`}>
          <div className="filters__head">
            <h3>Filters</h3>
            {hasFilters && (
              <button className="filters__clear" onClick={() => setParams(new URLSearchParams())}>
                Clear all
              </button>
            )}
            <button className="filters__close" onClick={() => setFiltersOpen(false)} aria-label="Close filters">
              <X size={20} />
            </button>
          </div>

          <div className="filters__group">
            <h4>Category</h4>
            <ul className="filters__list">
              <li>
                <button className={`filters__opt ${!category ? 'active' : ''}`} onClick={() => update({ category: '', area: '' })}>
                  All categories
                </button>
              </li>
              {(categories || []).map((c) => (
                <li key={c.slug}>
                  <button className={`filters__opt ${category === c.slug ? 'active' : ''}`} onClick={() => update({ category: c.slug, area: '' })}>
                    <span>{c.icon} {c.name}</span>
                    <span className="filters__badge">{c.vendorCount}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="filters__group">
            <h4>Area in Chennai</h4>
            <select className="select" value={area} onChange={(e) => update({ area: e.target.value })}>
              <option value="">All areas</option>
              {(areas || []).map((a) => (
                <option key={a.area} value={a.area}>{a.area} ({a.count})</option>
              ))}
            </select>
          </div>

          <div className="filters__group">
            <h4>Max budget</h4>
            <div className="filters__chips">
              {[50000, 150000, 300000, 600000].map((amt) => (
                <button
                  key={amt}
                  className={`chip ${String(maxPrice) === String(amt) ? 'active' : ''}`}
                  onClick={() => update({ maxPrice: String(maxPrice) === String(amt) ? '' : amt })}
                >
                  ≤ ₹{amt >= 100000 ? `${amt / 100000}L` : `${amt / 1000}k`}
                </button>
              ))}
            </div>
          </div>

          <div className="filters__group">
            <h4>Minimum rating</h4>
            <div className="filters__chips">
              {[4, 4.5].map((r) => (
                <button
                  key={r}
                  className={`chip ${String(minRating) === String(r) ? 'active' : ''}`}
                  onClick={() => update({ minRating: String(minRating) === String(r) ? '' : r })}
                >
                  {r}★ & up
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* ---------------- Results ---------------- */}
        <section className="results">
          <div className="results__bar">
            <button className="btn btn-outline btn-sm results__filter-btn" onClick={() => setFiltersOpen(true)}>
              <SlidersHorizontal size={16} /> Filters
            </button>
            <span className="results__count muted">
              {loading ? 'Loading…' : `${data?.total || 0} vendors`}
            </span>
            <label className="results__sort">
              Sort
              <select className="select" value={sort} onChange={(e) => update({ sort: e.target.value }, { resetPage: false })}>
                {SORTS.map(([v, l]) => (
                  <option key={v} value={v}>{l}</option>
                ))}
              </select>
            </label>
          </div>

          {hasFilters && (
            <div className="results__chips">
              {category && <button className="chip active" onClick={() => update({ category: '', area: '' })}>{activeCategory?.name} <X size={13} /></button>}
              {area && <button className="chip active" onClick={() => update({ area: '' })}>{area} <X size={13} /></button>}
              {maxPrice && <button className="chip active" onClick={() => update({ maxPrice: '' })}>≤ ₹{maxPrice} <X size={13} /></button>}
              {minRating && <button className="chip active" onClick={() => update({ minRating: '' })}>{minRating}★ & up <X size={13} /></button>}
              {q && <button className="chip active" onClick={() => update({ q: '' })}>"{q}" <X size={13} /></button>}
            </div>
          )}

          {loading ? (
            <VendorGridSkeleton count={9} />
          ) : data?.items?.length ? (
            <>
              <div className="grid cols-3">
                {data.items.map((v) => (
                  <VendorCard key={v._id} vendor={v} />
                ))}
              </div>

              {data.pages > 1 && (
                <div className="pager">
                  <button className="pager__btn" disabled={page <= 1} onClick={() => update({ page: page - 1 }, { resetPage: false })}>
                    <ChevronLeft size={18} /> Prev
                  </button>
                  <span className="pager__info">Page {page} of {data.pages}</span>
                  <button className="pager__btn" disabled={page >= data.pages} onClick={() => update({ page: page + 1 }, { resetPage: false })}>
                    Next <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </>
          ) : (
            <EmptyState
              title="No vendors match those filters"
              message="Try widening your budget or clearing a filter or two."
              action={<button className="btn btn-primary mt-16" onClick={() => setParams(new URLSearchParams())}>Clear filters</button>}
            />
          )}
        </section>
      </div>

      {filtersOpen && <div className="filters__scrim" onClick={() => setFiltersOpen(false)} />}
    </div>
  );
}
