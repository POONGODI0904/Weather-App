export function formatTemperature(value, unit = 'celsius') {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return '--';
  }
  const symbol = unit === 'celsius' ? '°C' : '°F';
  return `${Math.round(value)}${symbol}`;
}

export function convertTemperature(value, fromUnit, toUnit) {
  if (value === null || value === undefined || Number.isNaN(value)) {
    return null;
  }
  if (fromUnit === toUnit) return value;
  if (fromUnit === 'celsius' && toUnit === 'fahrenheit') {
    return (value * 9) / 5 + 32;
  }
  if (fromUnit === 'fahrenheit' && toUnit === 'celsius') {
    return ((value - 32) * 5) / 9;
  }
  return value;
}

export function getUnitSymbol(unit) {
  return unit === 'celsius' ? '°C' : '°F';
}
