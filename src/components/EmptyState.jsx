import { CloudSun } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="empty-state">
      <CloudSun size={72} strokeWidth={1} className="empty-state__icon" />
      <h3 className="empty-state__title">Search for a city</h3>
      <p className="empty-state__text">
        Enter a city name above to see the current weather and forecast.
      </p>
    </div>
  );
}
