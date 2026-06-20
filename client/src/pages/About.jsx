import { Link } from 'react-router-dom';
import { Sparkles, Search, Heart, CalendarCheck } from 'lucide-react';

const STEPS = [
  { icon: Search, t: 'Discover', d: 'Browse verified Chennai vendors by category, area and budget.' },
  { icon: Heart, t: 'Shortlist', d: 'Save your favourites and compare them side by side.' },
  { icon: CalendarCheck, t: 'Enquire', d: 'Send enquiries and get availability & pricing directly.' },
  { icon: Sparkles, t: 'Celebrate', d: 'Book with confidence and enjoy a stress-free wedding.' },
];

export default function About() {
  return (
    <div className="about">
      <section className="about__hero">
        <div className="container">
          <span className="eyebrow">Our story</span>
          <h1>We make wedding planning feel happy again.</h1>
          <p className="lead">
            Happy is a modern wedding marketplace built for Chennai. We bring the city's most-loved
            venues, photographers, makeup artists, decorators and more into one beautiful place — so
            you can spend less time hunting and more time celebrating.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-head"><div><span className="eyebrow">How it works</span><h2>Four happy steps</h2></div></div>
          <div className="grid cols-4">
            {STEPS.map((s, i) => (
              <div className="step card" key={s.t}>
                <span className="step__num">{i + 1}</span>
                <span className="value__icon"><s.icon size={22} /></span>
                <h3>{s.t}</h3>
                <p className="muted">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--tint">
        <div className="container about__stats">
          <div><strong>90+</strong><span>Curated vendors</span></div>
          <div><strong>12</strong><span>Categories</span></div>
          <div><strong>20+</strong><span>Chennai neighbourhoods</span></div>
          <div><strong>4.8★</strong><span>Average rating</span></div>
        </div>
      </section>

      <section className="cta">
        <div className="container cta__inner">
          <div>
            <h2>Find your dream team</h2>
            <p>Start browsing Chennai's best wedding vendors today.</p>
          </div>
          <div className="cta__actions">
            <Link to="/vendors" className="btn btn-gold">Browse vendors</Link>
            <Link to="/contact" className="btn btn-outline btn--on-dark">Contact us</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
