import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="container section center notfound">
      <span className="notfound__big">404</span>
      <h1>This page eloped.</h1>
      <p className="muted">We couldn't find what you were looking for.</p>
      <Link to="/" className="btn btn-primary mt-16">Back home</Link>
    </div>
  );
}
