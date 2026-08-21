import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import { useState, useCallback } from 'react';
import './styles/global.css';
import './styles/navbar.css';
import './styles/search.css';
import './styles/weather.css';
import './styles/forecast.css';
import './styles/responsive.css';

const UNIT_KEY = 'weather-app-unit';

function AppContent() {
  const [unit, setUnit] = useState(() => localStorage.getItem(UNIT_KEY) || 'celsius');

  const handleToggleUnit = useCallback((newUnit) => {
    setUnit(newUnit);
    localStorage.setItem(UNIT_KEY, newUnit);
  }, []);

  return (
    <div className="app">
      <Navbar unit={unit} onToggleUnit={handleToggleUnit} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
