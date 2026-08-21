import WeatherIcon from './WeatherIcon';
import { getWeatherLabel } from '../utils/weatherHelpers';
import { formatTemperature } from '../utils/formatTemperature';
import { getCurrentDateTime } from '../utils/formatDate';

export default function CurrentWeather({ weather, location, unit }) {
  if (!weather || !location) return null;

  const iconName = weather.isDay ? getDayIcon(weather.weatherCode) : getNightIcon(weather.weatherCode);
  const label = getWeatherLabel(weather.weatherCode);
  const temp = formatTemperature(weather.temperature, unit);
  const feelsLike = formatTemperature(weather.feelsLike, unit);
  const dateTime = getCurrentDateTime(weather.timezone);

  return (
    <section className="current-weather" aria-label="Current weather">
      <div className="current-weather__top">
        <div className="current-weather__info">
          <h2 className="current-weather__city">{location.name}</h2>
          <p className="current-weather__country">
            {[location.admin1, location.country].filter(Boolean).join(', ')}
          </p>
          <p className="current-weather__date">{dateTime}</p>
        </div>
        <div className="current-weather__icon-wrapper">
          <WeatherIcon name={iconName} size={96} className="current-weather__icon" />
        </div>
      </div>

      <div className="current-weather__main">
        <span className="current-weather__temp">{temp}</span>
        <span className="current-weather__condition">{label}</span>
      </div>

      <p className="current-weather__feels-like">
        Feels like {feelsLike}
      </p>
    </section>
  );
}

function getDayIcon(code) {
  const iconMap = {
    0: 'sun',
    1: 'sun',
    2: 'cloud-sun',
    3: 'cloud',
    45: 'cloud-fog',
    48: 'cloud-fog',
    51: 'cloud-drizzle',
    53: 'cloud-drizzle',
    55: 'cloud-drizzle',
    56: 'cloud-drizzle',
    57: 'cloud-drizzle',
    61: 'cloud-rain',
    63: 'cloud-rain',
    65: 'cloud-rain',
    66: 'cloud-rain',
    67: 'cloud-rain',
    71: 'cloud-snow',
    73: 'cloud-snow',
    75: 'cloud-snow',
    77: 'cloud-snow',
    80: 'cloud-rain',
    81: 'cloud-rain',
    82: 'cloud-rain',
    85: 'cloud-snow',
    86: 'cloud-snow',
    95: 'cloud-lightning',
    96: 'cloud-lightning',
    99: 'cloud-lightning',
  };
  return iconMap[code] || 'cloud';
}

function getNightIcon(code) {
  const dayIcon = getDayIcon(code);
  if (dayIcon === 'sun') return 'cloud'; // at night, clear sky shows a cloud icon since we don't have a moon icon
  return dayIcon;
}
