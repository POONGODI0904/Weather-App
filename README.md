# Weather Dashboard

A professional, modern, responsive weather forecast web application built with React and Vite. Search for any city worldwide to see current weather conditions and a 7-day forecast, with dark/light mode, temperature unit switching, search history, and geolocation support.

## Features

- **City Search** — Search weather by city name with instant validation and friendly error messages
- **Current Weather** — Temperature, weather condition, feels-like temperature, date/time, and dynamic weather icons
- **Weather Details** — Humidity, wind speed & direction, atmospheric pressure, visibility, UV index, sunrise, and sunset
- **7-Day Forecast** — Daily forecast with day, date, weather icon, condition, high/low temperatures, and precipitation probability
- **°C / °F Toggle** — Switch between Celsius and Fahrenheit; your preference persists across sessions
- **Current Location** — Use the browser's geolocation API to fetch weather for your current position
- **Search History** — Recently searched cities are saved in LocalStorage for quick re-access; duplicates are prevented and history is capped at 8 entries
- **Dark / Light Mode** — Theme toggle with system preference detection and LocalStorage persistence
- **Responsive Design** — Optimized for desktop, laptop, tablet, and mobile using CSS Grid and Flexbox
- **Loading Skeleton** — Animated skeleton placeholders while data loads
- **Error Handling** — Graceful handling of invalid cities, network failures, API errors, and geolocation denial
- **Accessibility** — Semantic HTML, keyboard-friendly search, proper ARIA labels, and focus states

## Technologies

- React 18
- Vite 5
- JavaScript (ES2020+)
- React Router v6
- lucide-react (icons)
- Open-Meteo API (free, no API key required)
- CSS3 with CSS Variables
- Browser Geolocation API
- LocalStorage

## Installation

```bash
npm install
npm run dev
```

The app runs on the Vite dev server (default: `http://localhost:5173`).

## Environment Variables

This project uses the **Open-Meteo API**, which is free and does **not** require an API key. No environment variables are needed to run the app.

If you prefer to use a different weather API (e.g., OpenWeatherMap, WeatherAPI), add your key to a `.env` file:

```env
VITE_WEATHER_API_KEY=your_api_key_here
```

And update `src/services/weatherApi.js` accordingly.

## API Setup

The app uses two Open-Meteo endpoints:

1. **Geocoding API** — `https://geocoding-api.open-meteo.com/v1/search` — converts city names to coordinates
2. **Forecast API** — `https://api.open-meteo.com/v1/forecast` — returns current weather, hourly data (visibility, UV index), and a 7-day daily forecast

No registration or API key is required.

## Project Structure

```
weather-app/
├── public/
│   └── weather.svg              # Favicon
├── src/
│   ├── components/
│   │   ├── Navbar.jsx            # Top bar with unit toggle and theme switch
│   │   ├── SearchBar.jsx         # City search input with validation
│   │   ├── CurrentWeather.jsx    # Main weather card (city, temp, condition)
│   │   ├── WeatherDetails.jsx    # Grid of detail cards (humidity, wind, etc.)
│   │   ├── Forecast.jsx          # 7-day forecast container
│   │   ├── ForecastCard.jsx      # Individual forecast day card
│   │   ├── WeatherIcon.jsx       # Maps weather codes to lucide icons
│   │   ├── SearchHistory.jsx     # Recent searches chips
│   │   ├── Loading.jsx           # Skeleton loading state
│   │   ├── ErrorMessage.jsx      # Error display with retry
│   │   └── EmptyState.jsx        # Initial empty prompt
│   ├── hooks/
│   │   └── useWeather.js         # Custom hook managing weather state & API calls
│   ├── services/
│   │   └── weatherApi.js         # All API logic (geocoding, fetch, parse)
│   ├── context/
│   │   └── ThemeContext.jsx      # Dark/light theme provider
│   ├── utils/
│   │   ├── formatTemperature.js  # Temperature formatting & conversion
│   │   ├── formatDate.js         # Date/time formatting helpers
│   │   └── weatherHelpers.js     # Weather code mapping, UV, wind, visibility
│   ├── pages/
│   │   ├── Home.jsx              # Main page composing all components
│   │   └── NotFound.jsx          # 404 page
│   ├── styles/
│   │   ├── global.css            # CSS variables, reset, shared styles
│   │   ├── navbar.css            # Navbar styles
│   │   ├── search.css            # Search bar & history styles
│   │   ├── weather.css           # Current weather & detail cards
│   │   ├── forecast.css          # Forecast grid styles
│   │   └── responsive.css        # Media queries for all breakpoints
│   ├── App.jsx                   # Root component with router & providers
│   └── main.jsx                  # React entry point
├── .gitignore
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

## How to Run Locally

1. Clone the repository
2. Run `npm install`
3. Run `npm run dev`
4. Open the URL shown in your terminal (typically `http://localhost:5173`)

## Data Flow

```
User enters city name
        ↓
SearchBar → Home → useWeather.searchByCity()
        ↓
weatherApi.searchCity() → Open-Meteo Geocoding API
        ↓
weatherApi.fetchWeather() → Open-Meteo Forecast API
        ↓
Parsed weather + forecast data
        ↓
useWeather updates state (weather, forecast, location)
        ↓
Home renders CurrentWeather, WeatherDetails, Forecast
```

For geolocation: the browser provides coordinates → `weatherApi.reverseGeocode()` resolves the city name → `fetchWeather()` retrieves data.

## Future Improvements

- Hourly forecast view (next 24 hours)
- Weather map integration
- Push notifications for severe weather
- Multi-language support
- PWA / offline support
- Air quality index
- Pollen / allergy forecast
- Custom dashboard with favorite cities
