import { NavLink } from "react-router-dom";
import { useSettings } from "../context/SettingsContext.jsx";

export default function Navbar() {
  const { theme, toggleTheme } = useSettings();

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <NavLink to="/" className="brand" aria-label="Skyline Weather home">
          Skyline
        </NavLink>
        <nav aria-label="Main">
          <ul className="navbar__links">
            <li><NavLink to="/" end>Weather</NavLink></li>
            <li><NavLink to="/about">About</NavLink></li>
            <li><NavLink to="/contact">Contact</NavLink></li>
          </ul>
        </nav>
        <button
          type="button"
          className="icon-btn"
          onClick={toggleTheme}
          aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
          title="Toggle theme"
        >
          {theme === "light" ? "🌙" : "☀️"}
        </button>
      </div>
    </header>
  );
}
