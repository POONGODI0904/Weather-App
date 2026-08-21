import { useState, useCallback, useRef } from 'react';
import { searchCity, fetchWeather, reverseGeocode } from '../services/weatherApi';

export function useWeather() {
  const [weather, setWeather] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const requestToken = useRef(0);

  const searchByCity = useCallback(async (cityName) => {
    const token = ++requestToken.current;
    setLoading(true);
    setError(null);
    try {
      const geo = await searchCity(cityName);
      const data = await fetchWeather(geo.latitude, geo.longitude, geo.timezone);
      if (token !== requestToken.current) return;
      setLocation(geo);
      setWeather(data.weather);
      setForecast(data.forecast);
    } catch (err) {
      if (token !== requestToken.current) return;
      setError(err.message || 'Failed to fetch weather data.');
      setWeather(null);
      setForecast([]);
    } finally {
      if (token === requestToken.current) setLoading(false);
    }
  }, []);

  const searchByCoords = useCallback(async (lat, lon) => {
    const token = ++requestToken.current;
    setLoading(true);
    setError(null);
    try {
      const geo = await reverseGeocode(lat, lon);
      const data = await fetchWeather(lat, lon, geo.timezone || 'auto');
      if (token !== requestToken.current) return;
      setLocation(geo);
      setWeather(data.weather);
      setForecast(data.forecast);
    } catch (err) {
      if (token !== requestToken.current) return;
      setError(err.message || 'Failed to fetch weather data.');
      setWeather(null);
      setForecast([]);
    } finally {
      if (token === requestToken.current) setLoading(false);
    }
  }, []);

  const clear = useCallback(() => {
    setWeather(null);
    setForecast([]);
    setLocation(null);
    setError(null);
  }, []);

  return {
    weather,
    forecast,
    location,
    loading,
    error,
    searchByCity,
    searchByCoords,
    clear,
  };
}
