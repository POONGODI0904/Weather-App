import { Droplets, Wind, Gauge, Eye, Sun, Sunrise, Sunset } from 'lucide-react';
import {
  formatWindSpeed,
  getWindDirection,
  formatPressure,
  formatVisibility,
  getUVIndexLabel,
} from '../utils/weatherHelpers';
import { formatTime } from '../utils/formatDate';

export default function WeatherDetails({ weather, unit }) {
  if (!weather) return null;

  const uvInfo = getUVIndexLabel(weather.uvIndex);

  const details = [
    {
      icon: Droplets,
      label: 'Humidity',
      value: weather.humidity != null ? `${weather.humidity}%` : '--',
      hint: weather.humidity != null ? getHumidityHint(weather.humidity) : '',
    },
    {
      icon: Wind,
      label: 'Wind',
      value: formatWindSpeed(weather.windSpeed),
      hint: getWindDirection(weather.windDirection),
    },
    {
      icon: Gauge,
      label: 'Pressure',
      value: formatPressure(weather.pressure),
      hint: '',
    },
    {
      icon: Eye,
      label: 'Visibility',
      value: formatVisibility(weather.visibility),
      hint: '',
    },
    {
      icon: Sun,
      label: 'UV Index',
      value: weather.uvIndex != null ? `${Math.round(weather.uvIndex)}` : '--',
      hint: uvInfo.label,
      hintColor: uvInfo.color,
    },
    {
      icon: Sunrise,
      label: 'Sunrise',
      value: formatTime(weather.sunrise, weather.timezone),
      hint: '',
    },
    {
      icon: Sunset,
      label: 'Sunset',
      value: formatTime(weather.sunset, weather.timezone),
      hint: '',
    },
  ];

  return (
    <section className="weather-details" aria-label="Weather details">
      <h3 className="weather-details__title">Weather Details</h3>
      <div className="weather-details__grid">
        {details.map((d) => (
          <WeatherDetailCard
            key={d.label}
            icon={d.icon}
            label={d.label}
            value={d.value}
            hint={d.hint}
            hintColor={d.hintColor}
          />
        ))}
      </div>
    </section>
  );
}

function WeatherDetailCard({ icon: Icon, label, value, hint, hintColor }) {
  return (
    <div className="detail-card">
      <div className="detail-card__header">
        <Icon size={20} strokeWidth={1.75} className="detail-card__icon" />
        <span className="detail-card__label">{label}</span>
      </div>
      <p className="detail-card__value">{value}</p>
      {hint && (
        <p className="detail-card__hint" style={hintColor ? { color: hintColor } : undefined}>
          {hint}
        </p>
      )}
    </div>
  );
}

function getHumidityHint(humidity) {
  if (humidity < 30) return 'Dry';
  if (humidity < 60) return 'Comfortable';
  if (humidity < 80) return 'Humid';
  return 'Very Humid';
}
