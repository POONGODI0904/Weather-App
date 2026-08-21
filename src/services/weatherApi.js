// Weather API service using Open-Meteo (free, no API key required)
// https://open-meteo.com/

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';
const FORECAST_URL = 'https://api.open-meteo.com/v1/forecast';
const REVERSE_GEO_URL = 'https://geocoding-api.open-meteo.com/v1/reverse';

async function fetchJSON(url) {
  let response;
  try {
    response = await fetch(url);
  } catch (err) {
    throw new Error('Network error — please check your internet connection and try again.');
  }
  if (!response.ok) {
    throw new Error(`Request failed with status ${response.status}. Please try again.`);
  }
  const data = await response.json();
  if (data.error) {
    throw new Error(data.reason || data.error || 'An unexpected API error occurred.');
  }
  return data;
}

export async function searchCity(cityName) {
  if (!cityName || !cityName.trim()) {
    throw new Error('Please enter a city name.');
  }
  const url = `${GEOCODING_URL}?name=${encodeURIComponent(cityName.trim())}&count=1&language=en&format=json`;
  const data = await fetchJSON(url);

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${cityName}" not found. Please check the spelling and try again.`);
  }

  const result = data.results[0];
  return {
    name: result.name,
    country: result.country || '',
    countryCode: result.country_code || '',
    admin1: result.admin1 || '',
    latitude: result.latitude,
    longitude: result.longitude,
    timezone: result.timezone || 'auto',
    label: [result.name, result.admin1, result.country].filter(Boolean).join(', '),
  };
}

export async function reverseGeocode(lat, lon) {
  try {
    const url = `${REVERSE_GEO_URL}?latitude=${lat}&longitude=${lon}&language=en&format=json`;
    const data = await fetchJSON(url);
    if (data.results && data.results.length > 0) {
      const r = data.results[0];
      return {
        name: r.name,
        country: r.country || '',
        countryCode: r.country_code || '',
        admin1: r.admin1 || '',
        latitude: lat,
        longitude: lon,
        timezone: r.timezone || 'auto',
        label: [r.name, r.admin1, r.country].filter(Boolean).join(', '),
      };
    }
  } catch {
    // fall through to default
  }
  return {
    name: 'My Location',
    country: '',
    countryCode: '',
    admin1: '',
    latitude: lat,
    longitude: lon,
    timezone: 'auto',
    label: `${lat.toFixed(2)}, ${lon.toFixed(2)}`,
  };
}

export async function fetchWeather(lat, lon, timezone = 'auto') {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    timezone,
    current: [
      'temperature_2m',
      'relative_humidity_2m',
      'apparent_temperature',
      'is_day',
      'precipitation',
      'weather_code',
      'cloud_cover',
      'pressure_msl',
      'surface_pressure',
      'wind_speed_10m',
      'wind_direction_10m',
      'wind_gusts_10m',
    ].join(','),
    hourly: ['visibility', 'uv_index', 'is_day'].join(','),
    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'apparent_temperature_max',
      'apparent_temperature_min',
      'sunrise',
      'sunset',
      'precipitation_sum',
      'precipitation_probability_max',
      'wind_speed_10m_max',
      'uv_index_max',
    ].join(','),
    forecast_days: 7,
    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',
    precipitation_unit: 'mm',
  });

  const url = `${FORECAST_URL}?${params.toString()}`;
  const data = await fetchJSON(url);

  return parseWeatherData(data);
}

function parseWeatherData(data) {
  const { current, daily, hourly, timezone } = data;

  // Find current hour index to get visibility and UV
  const nowISO = current.time;
  let currentHourIndex = 0;
  if (hourly && hourly.time) {
    currentHourIndex = hourly.time.findIndex((t) => t === nowISO);
    if (currentHourIndex === -1) {
      // find closest hour
      const nowTime = new Date(nowISO).getTime();
      let minDiff = Infinity;
      hourly.time.forEach((t, i) => {
        const diff = Math.abs(new Date(t).getTime() - nowTime);
        if (diff < minDiff) {
          minDiff = diff;
          currentHourIndex = i;
        }
      });
    }
  }

  const visibility = hourly?.visibility?.[currentHourIndex] ?? null;
  const uvIndex = hourly?.uv_index?.[currentHourIndex] ?? daily?.uv_index_max?.[0] ?? null;

  const weather = {
    cityTime: current.time,
    timezone,
    temperature: current.temperature_2m,
    feelsLike: current.apparent_temperature,
    humidity: current.relative_humidity_2m,
    isDay: current.is_day === 1,
    precipitation: current.precipitation,
    weatherCode: current.weather_code,
    cloudCover: current.cloud_cover,
    pressure: current.pressure_msl ?? current.surface_pressure,
    windSpeed: current.wind_speed_10m,
    windDirection: current.wind_direction_10m,
    windGusts: current.wind_gusts_10m,
    visibility,
    uvIndex,
    sunrise: daily?.sunrise?.[0] ?? null,
    sunset: daily?.sunset?.[0] ?? null,
  };

  const forecast = [];
  if (daily && daily.time) {
    for (let i = 0; i < daily.time.length; i++) {
      forecast.push({
        date: daily.time[i],
        weatherCode: daily.weather_code[i],
        tempMax: daily.temperature_2m_max[i],
        tempMin: daily.temperature_2m_min[i],
        feelsLikeMax: daily.apparent_temperature_max[i],
        feelsLikeMin: daily.apparent_temperature_min[i],
        sunrise: daily.sunrise[i],
        sunset: daily.sunset[i],
        precipitation: daily.precipitation_sum[i],
        precipitationProbability: daily.precipitation_probability_max[i],
        windSpeedMax: daily.wind_speed_10m_max[i],
        uvIndexMax: daily.uv_index_max[i],
      });
    }
  }

  return { weather, forecast, timezone };
}
