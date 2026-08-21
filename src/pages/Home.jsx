import { useState, useCallback, useEffect } from 'react';
import SearchBar from '../components/SearchBar';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import Forecast from '../components/Forecast';
import SearchHistory from '../components/SearchHistory';
import Loading from '../components/Loading';
import ErrorMessage from '../components/ErrorMessage';
import EmptyState from '../components/EmptyState';
import { useWeather } from '../hooks/useWeather';

const HISTORY_KEY = 'weather-app-history';
const UNIT_KEY = 'weather-app-unit';
const MAX_HISTORY = 8;

export default function Home() {
  const { weather, forecast, location, loading, error, searchByCity, searchByCoords } = useWeather();
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem(UNIT_KEY) || 'celsius';
  });
  const [history, setHistory] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
    } catch {
      return [];
    }
  });
  const [geoLoading, setGeoLoading] = useState(false);
  const [geoError, setGeoError] = useState(null);
  const [lastQuery, setLastQuery] = useState(null);

  useEffect(() => {
    localStorage.setItem(UNIT_KEY, unit);
  }, [unit]);

  const addToHistory = useCallback((loc) => {
    setHistory((prev) => {
      const filtered = prev.filter((h) => h.label !== loc.label);
      const updated = [loc, ...filtered].slice(0, MAX_HISTORY);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleSearch = useCallback((city) => {
    setLastQuery(city);
    searchByCity(city).then(() => {
      // history is added on successful weather fetch with location
    });
  }, [searchByCity]);

  // Add to history when location changes (successful fetch)
  useEffect(() => {
    if (location) {
      addToHistory(location);
    }
  }, [location, addToHistory]);

  const handleUseLocation = useCallback(() => {
    setGeoError(null);
    if (!navigator.geolocation) {
      setGeoError('Geolocation is not supported by your browser.');
      return;
    }
    setGeoLoading(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setGeoLoading(false);
        const { latitude, longitude } = position.coords;
        setLastQuery('my-location');
        searchByCoords(latitude, longitude);
      },
      (err) => {
        setGeoLoading(false);
        let msg = 'Unable to get your location.';
        if (err.code === err.PERMISSION_DENIED) {
          msg = 'Location permission denied. Please allow location access or search by city name.';
        } else if (err.code === err.POSITION_UNAVAILABLE) {
          msg = 'Location information is unavailable.';
        } else if (err.code === err.TIMEOUT) {
          msg = 'Location request timed out.';
        }
        setGeoError(msg);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }, [searchByCoords]);

  const handleHistorySelect = useCallback((city) => {
    setLastQuery(city.label);
    searchByCoords(city.latitude, city.longitude);
  }, [searchByCoords]);

  const handleHistoryClear = useCallback(() => {
    setHistory([]);
    localStorage.removeItem(HISTORY_KEY);
  }, []);

  const handleHistoryRemove = useCallback((city) => {
    setHistory((prev) => {
      const updated = prev.filter((h) => h.label !== city.label);
      localStorage.setItem(HISTORY_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const handleRetry = useCallback(() => {
    if (lastQuery === 'my-location') {
      handleUseLocation();
    } else if (lastQuery) {
      searchByCity(lastQuery);
    }
  }, [lastQuery, searchByCity, handleUseLocation]);

  const handleToggleUnit = useCallback((newUnit) => {
    setUnit(newUnit);
  }, []);

  const showEmptyState = !loading && !error && !weather;
  const showError = !loading && !!error;

  return (
    <div className="home">
      <SearchBar onSearch={handleSearch} onUseLocation={handleUseLocation} geoLoading={geoLoading} />

      {geoError && (
        <div className="home__geo-error" role="alert">
          {geoError}
        </div>
      )}

      <SearchHistory
        history={history}
        onSelect={handleHistorySelect}
        onClear={handleHistoryClear}
        onRemove={handleHistoryRemove}
      />

      <main className="home__content">
        {loading && <Loading />}

        {showError && <ErrorMessage message={error} onRetry={handleRetry} />}

        {showEmptyState && <EmptyState />}

        {!loading && !error && weather && (
          <div className="home__weather" style={{ animation: 'fadeInUp 0.5s ease' }}>
            <CurrentWeather weather={weather} location={location} unit={unit} />
            <WeatherDetails weather={weather} unit={unit} />
            <Forecast forecast={forecast} unit={unit} />
          </div>
        )}
      </main>

      <footer className="home__footer">
        <p>Weather data by Open-Meteo · Built with React</p>
      </footer>
    </div>
  );
}
