import { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { Heart, Menu, X, Search, UserRound, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Logo from './Logo.jsx';

const LINKS = [
  { to: '/vendors', label: 'Vendors' },
  { to: '/categories', label: 'Categories' },
  { to: '/real-weddings', label: 'Real Weddings' },
  { to: '/about', label: 'About' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { user, logout, shortlist } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock scroll when the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const close = () => setOpen(false);
  const shortlistCount = shortlist?.size || 0;

  return (
    <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
      <div className="container nav__inner">
        <Link to="/" className="nav__brand" onClick={close}>
          <Logo />
        </Link>

        <nav className="nav__links" aria-label="Primary">
          {LINKS.map((l) => (
            <NavLink key={l.to} to={l.to} className={({ isActive }) => `nav__link ${isActive ? 'active' : ''}`}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="nav__actions">
          <button className="nav__icon" aria-label="Search vendors" onClick={() => navigate('/vendors')}>
            <Search size={20} />
          </button>
          <Link to="/shortlist" className="nav__icon nav__heart" aria-label="Shortlist">
            <Heart size={20} />
            {shortlistCount > 0 && <span className="nav__count">{shortlistCount}</span>}
          </Link>

          {user ? (
            <div className="nav__user">
              <span className="nav__avatar" title={user.name}>
                {user.name.charAt(0).toUpperCase()}
              </span>
              <button className="btn btn-outline btn-sm" onClick={logout}>
                <LogOut size={15} /> Logout
              </button>
            </div>
          ) : (
            <Link to="/login" className="btn btn-primary btn-sm nav__login">
              <UserRound size={16} /> Sign in
            </Link>
          )}

          <button className="nav__burger" onClick={() => setOpen((v) => !v)} aria-label="Menu">
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div className={`nav__drawer ${open ? 'open' : ''}`}>
        {LINKS.map((l) => (
          <NavLink key={l.to} to={l.to} className="nav__drawer-link" onClick={close}>
            {l.label}
          </NavLink>
        ))}
        <NavLink to="/shortlist" className="nav__drawer-link" onClick={close}>
          Shortlist {shortlistCount > 0 && `(${shortlistCount})`}
        </NavLink>
        {user ? (
          <button className="btn btn-outline btn-block mt-8" onClick={() => { logout(); close(); }}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="btn btn-primary btn-block mt-8" onClick={close}>
            Sign in
          </Link>
        )}
      </div>
      {open && <div className="nav__scrim" onClick={close} />}
    </header>
  );
}
