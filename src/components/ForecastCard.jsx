import WeatherIcon from './WeatherIcon';
import { getWeatherLabel } from '../utils/weatherHelpers';
import { formatTemperature } from '../utils/formatTemperature';
import { getDayName, getShortDate, isToday } from '../utils/formatDate';

export default function ForecastCard({ day, unit, index }) {
  const date = new Date(day.date);
  const dayName = isToday(day.date) ? 'Today' : getDayName(date, true);
  const dateLabel = getShortDate(date);
  const label = getWeatherLabel(day.weatherCode);

  return (
    <div className="forecast-card" style={{ animationDelay: `${index * 60}ms` }}>
      <p className="forecast-card__day">{dayName}</p>
      <p className="forecast-card__date">{dateLabel}</p>
      <div className="forecast-card__icon">
        <WeatherIcon name={getDayIcon(day.weatherCode)} size={40} strokeWidth={1.5} />
      </div>
      <p className="forecast-card__condition">{label}</p>
      <div className="forecast-card__temps">
        <span className="forecast-card__temp-max">{formatTemperature(day.tempMax, unit)}</span>
        <span className="forecast-card__temp-min">{formatTemperature(day.tempMin, unit)}</span>
      </div>
      {day.precipitationProbability != null && day.precipitationProbability > 0 && (
        <p className="forecast-card__precip">
          {day.precipitationProbability}% rain
        </p>
      )}
    </div>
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
