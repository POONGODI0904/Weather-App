import ForecastCard from './ForecastCard';

export default function Forecast({ forecast, unit }) {
  if (!forecast || forecast.length === 0) return null;

  return (
    <section className="forecast" aria-label="7-day forecast">
      <h3 className="forecast__title">7-Day Forecast</h3>
      <div className="forecast__grid">
        {forecast.map((day, i) => (
          <ForecastCard key={day.date} day={day} unit={unit} index={i} />
        ))}
      </div>
    </section>
  );
}
