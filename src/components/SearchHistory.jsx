import { Clock, X } from 'lucide-react';

export default function SearchHistory({ history, onSelect, onClear, onRemove }) {
  if (!history || history.length === 0) return null;

  return (
    <section className="search-history" aria-label="Recent searches">
      <div className="search-history__header">
        <h3 className="search-history__title">
          <Clock size={18} strokeWidth={1.75} />
          Recent Searches
        </h3>
        <button type="button" className="search-history__clear" onClick={onClear}>
          Clear All
        </button>
      </div>
      <div className="search-history__list">
        {history.map((city) => (
          <div key={city.label} className="search-history__item">
            <button
              type="button"
              className="search-history__btn"
              onClick={() => onSelect(city)}
            >
              <span className="search-history__city">{city.name}</span>
              {city.country && (
                <span className="search-history__country">{city.country}</span>
              )}
            </button>
            <button
              type="button"
              className="search-history__remove"
              onClick={() => onRemove(city)}
              aria-label={`Remove ${city.name} from history`}
            >
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
