// WMO weather interpretation codes
// https://open-meteo.com/en/docs
const WEATHER_CODES = {
  0: { label: 'Clear sky', icon: 'sun' },
  1: { label: 'Mainly clear', icon: 'sun' },
  2: { label: 'Partly cloudy', icon: 'cloud-sun' },
  3: { label: 'Overcast', icon: 'cloud' },
  45: { label: 'Fog', icon: 'cloud-fog' },
  48: { label: 'Depositing rime fog', icon: 'cloud-fog' },
  51: { label: 'Light drizzle', icon: 'cloud-drizzle' },
  53: { label: 'Moderate drizzle', icon: 'cloud-drizzle' },
  55: { label: 'Dense drizzle', icon: 'cloud-drizzle' },
  56: { label: 'Light freezing drizzle', icon: 'cloud-drizzle' },
  57: { label: 'Dense freezing drizzle', icon: 'cloud-drizzle' },
  61: { label: 'Slight rain', icon: 'cloud-rain' },
  63: { label: 'Moderate rain', icon: 'cloud-rain' },
  65: { label: 'Heavy rain', icon: 'cloud-rain' },
  66: { label: 'Light freezing rain', icon: 'cloud-rain' },
  67: { label: 'Heavy freezing rain', icon: 'cloud-rain' },
  71: { label: 'Slight snow', icon: 'cloud-snow' },
  73: { label: 'Moderate snow', icon: 'cloud-snow' },
  75: { label: 'Heavy snow', icon: 'cloud-snow' },
  77: { label: 'Snow grains', icon: 'cloud-snow' },
  80: { label: 'Slight rain showers', icon: 'cloud-rain' },
  81: { label: 'Moderate rain showers', icon: 'cloud-rain' },
  82: { label: 'Violent rain showers', icon: 'cloud-rain' },
  85: { label: 'Slight snow showers', icon: 'cloud-snow' },
  86: { label: 'Heavy snow showers', icon: 'cloud-snow' },
  95: { label: 'Thunderstorm', icon: 'cloud-lightning' },
  96: { label: 'Thunderstorm with slight hail', icon: 'cloud-lightning' },
  99: { label: 'Thunderstorm with heavy hail', icon: 'cloud-lightning' },
};

export function getWeatherInfo(code) {
  return WEATHER_CODES[code] || { label: 'Unknown', icon: 'cloud' };
}

export function getWeatherIconName(code) {
  const info = getWeatherInfo(code);
  return info.icon;
}

export function getWeatherLabel(code) {
  return getWeatherInfo(code).label;
}

export function isDayTime(current, sunrise, sunset) {
  if (!current || !sunrise || !sunset) return true;
  const now = new Date(current).getTime();
  const rise = new Date(sunrise).getTime();
  const set = new Date(sunset).getTime();
  return now >= rise && now <= set;
}

export function getUVIndexLabel(uv) {
  if (uv === null || uv === undefined) return { label: 'Unknown', color: 'var(--color-neutral-500)' };
  if (uv < 3) return { label: 'Low', color: 'var(--color-success)' };
  if (uv < 6) return { label: 'Moderate', color: 'var(--color-warning)' };
  if (uv < 8) return { label: 'High', color: 'var(--color-accent)' };
  if (uv < 11) return { label: 'Very High', color: 'var(--color-error)' };
  return { label: 'Extreme', color: 'var(--color-error)' };
}

export function getWindDirection(degrees) {
  if (degrees === null || degrees === undefined) return '--';
  const directions = ['N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE', 'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'];
  const index = Math.round(degrees / 22.5) % 16;
  return directions[index];
}

export function formatVisibility(meters) {
  if (!meters && meters !== 0) return '--';
  const km = meters / 1000;
  return `${km.toFixed(1)} km`;
}

export function formatPressure(hpa) {
  if (hpa === null || hpa === undefined) return '--';
  return `${Math.round(hpa)} hPa`;
}

export function formatWindSpeed(speed, unit = 'kmh') {
  if (speed === null || speed === undefined) return '--';
  const suffix = unit === 'mph' ? ' mph' : ' km/h';
  return `${Math.round(speed)}${suffix}`;
}
