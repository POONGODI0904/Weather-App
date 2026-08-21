const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function getCurrentDateTime(timezone) {
  const now = new Date();
  return formatFullDate(now, timezone);
}

export function formatFullDate(date, timezone) {
  const opts = {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  };
  if (timezone) {
    opts.timeZone = timezone;
  }
  return date.toLocaleString('en-US', opts);
}

export function getDayName(date, short = false) {
  const d = date instanceof Date ? date : new Date(date);
  return short ? DAYS_SHORT[d.getDay()] : DAYS[d.getDay()];
}

export function getShortDate(date) {
  const d = date instanceof Date ? date : new Date(date);
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`;
}

export function formatTime(isoString, timezone) {
  if (!isoString) return '--';
  const date = new Date(isoString);
  const opts = {
    hour: '2-digit',
    minute: '2-digit',
  };
  if (timezone) {
    opts.timeZone = timezone;
  }
  return date.toLocaleTimeString('en-US', opts);
}

export function isToday(dateStr) {
  const date = new Date(dateStr);
  const today = new Date();
  return (
    date.getFullYear() === today.getFullYear() &&
    date.getMonth() === today.getMonth() &&
    date.getDate() === today.getDate()
  );
}
