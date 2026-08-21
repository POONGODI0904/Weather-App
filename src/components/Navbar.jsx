import { CloudSun, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ unit, onToggleUnit }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="navbar">
      <div className="navbar__container">
        <div className="navbar__brand">
          <CloudSun className="navbar__logo" size={28} strokeWidth={2} />
          <span className="navbar__title">Weather Dashboard</span>
        </div>

        <div className="navbar__actions">
          <div className="navbar__unit-toggle" role="group" aria-label="Temperature unit">
            <button
              type="button"
              className={`navbar__unit-btn ${unit === 'celsius' ? 'is-active' : ''}`}
              onClick={() => onToggleUnit('celsius')}
              aria-pressed={unit === 'celsius'}
            >
              °C
            </button>
            <button
              type="button"
              className={`navbar__unit-btn ${unit === 'fahrenheit' ? 'is-active' : ''}`}
              onClick={() => onToggleUnit('fahrenheit')}
              aria-pressed={unit === 'fahrenheit'}
            >
              °F
            </button>
          </div>

          <button
            type="button"
            className="navbar__theme-btn"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
            title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}
