import { useState, useRef, useEffect } from 'react';
import { Search, MapPin, X, Loader2 } from 'lucide-react';

export default function SearchBar({ onSearch, onUseLocation, geoLoading }) {
  const [value, setValue] = useState('');
  const [validationError, setValidationError] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = value.trim();
    if (!trimmed) {
      setValidationError('Please enter a city name.');
      return;
    }
    setValidationError('');
    onSearch(trimmed);
  };

  const handleClear = () => {
    setValue('');
    setValidationError('');
    inputRef.current?.focus();
  };

  return (
    <div className="search">
      <form className="search__form" onSubmit={handleSubmit} role="search">
        <div className="search__input-wrapper">
          <Search className="search__icon" size={20} strokeWidth={2} />
          <input
            ref={inputRef}
            type="text"
            className="search__input"
            placeholder="Search for a city..."
            value={value}
            onChange={(e) => {
              setValue(e.target.value);
              if (validationError) setValidationError('');
            }}
            aria-label="City name"
            aria-invalid={!!validationError}
            aria-describedby={validationError ? 'search-error' : undefined}
            autoComplete="off"
            spellCheck="false"
          />
          {value && (
            <button
              type="button"
              className="search__clear"
              onClick={handleClear}
              aria-label="Clear search"
            >
              <X size={18} />
            </button>
          )}
        </div>

        <button type="submit" className="search__btn">
          Search
        </button>

        <button
          type="button"
          className="search__location-btn"
          onClick={onUseLocation}
          disabled={geoLoading}
          title="Use my current location"
        >
          {geoLoading ? (
            <Loader2 className="search__location-spinner" size={20} />
          ) : (
            <MapPin size={20} />
          )}
          <span className="search__location-text">My Location</span>
        </button>
      </form>

      {validationError && (
        <p id="search-error" className="search__error" role="alert">
          {validationError}
        </p>
      )}
    </div>
  );
}
