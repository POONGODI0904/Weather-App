import {
  Sun,
  CloudSun,
  Cloud,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  CloudLightning,
} from 'lucide-react';

const ICON_MAP = {
  sun: Sun,
  'cloud-sun': CloudSun,
  cloud: Cloud,
  'cloud-fog': CloudFog,
  'cloud-drizzle': CloudDrizzle,
  'cloud-rain': CloudRain,
  'cloud-snow': CloudSnow,
  'cloud-lightning': CloudLightning,
};

export default function WeatherIcon({ name, size = 64, className = '', strokeWidth = 1.5 }) {
  const Icon = ICON_MAP[name] || Cloud;
  return <Icon size={size} strokeWidth={strokeWidth} className={className} />;
}
