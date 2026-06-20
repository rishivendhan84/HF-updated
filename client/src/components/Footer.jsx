import { Link } from 'react-router-dom';
import { Instagram, Facebook, Youtube, Mail, Phone, MapPin } from 'lucide-react';
import Logo from './Logo.jsx';

const CATS = [
  ['Venues', '/vendors?category=venues'],
  ['Photographers', '/vendors?category=photographers'],
  ['Bridal Makeup', '/vendors?category=makeup'],
  ['Decor & Florists', '/vendors?category=decor'],
  ['Caterers', '/vendors?category=catering'],
];

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__grid">
        <div className="footer__brand">
          <Logo light />
          <p className="footer__tag">
            Chennai's modern wedding marketplace. Discover, shortlist and book the city's most-loved
            vendors — all in one happy place.
          </p>
          <div className="footer__social">
            <a href="#" aria-label="Instagram"><Instagram size={18} /></a>
            <a href="#" aria-label="Facebook"><Facebook size={18} /></a>
            <a href="#" aria-label="YouTube"><Youtube size={18} /></a>
          </div>
        </div>

        <div>
          <h4 className="footer__head">Top categories</h4>
          <ul className="footer__links">
            {CATS.map(([label, to]) => (
              <li key={to}><Link to={to}>{label}</Link></li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="footer__head">Company</h4>
          <ul className="footer__links">
            <li><Link to="/about">About Happy</Link></li>
            <li><Link to="/real-weddings">Real Weddings</Link></li>
            <li><Link to="/vendors">Browse Vendors</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="footer__head">Get in touch</h4>
          <ul className="footer__links footer__contact">
            <li><MapPin size={16} /> Nungambakkam, Chennai 600034</li>
            <li><Phone size={16} /> +91 98400 00000</li>
            <li><Mail size={16} /> hello@happy.example.com</li>
          </ul>
        </div>
      </div>

      <div className="footer__bar">
        <div className="container footer__bar-inner">
          <span>© {new Date().getFullYear()} Happy. Made with ♥ in Chennai.</span>
          <span className="footer__fine">A demo wedding marketplace · All vendors are fictional.</span>
        </div>
      </div>
    </footer>
  );
}
