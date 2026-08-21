import { Link } from 'react-router-dom';
import { CloudOff } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="not-found">
      <CloudOff size={64} strokeWidth={1} className="not-found__icon" />
      <h1 className="not-found__title">404</h1>
      <p className="not-found__text">This page could not be found.</p>
      <Link to="/" className="not-found__link">Back to Weather</Link>
    </div>
  );
}
