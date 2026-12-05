import { CITIES, DEFAULT_CITY } from "../data/cities.js";
import { useSettings } from "../context/SettingsContext.jsx";
import useWeather from "../hooks/useWeather.js";
import CitySelect from "../components/CitySelect.jsx";
import UnitToggle from "../components/UnitToggle.jsx";
import WeatherCard from "../components/WeatherCard.jsx";

export default function Home() {
  const { city: cityName, setCity } = useSettings();
  // Fall back to the default if a stale value is in localStorage.
  const city =
    CITIES.find((c) => c.name === cityName) ||
    CITIES.find((c) => c.name === DEFAULT_CITY);

  // Fetches on mount, and again whenever the selected city changes.
  const { data, loading, error, retry } = useWeather(city);

  return (
    <section className="dashboard">
      <h1 className="sr-only">Weather dashboard</h1>

      <div className="controls panel">
        <CitySelect value={city.name} onChange={setCity} />
        <UnitToggle />
      </div>

      <div className="panel panel--result">
        {loading && <p className="status" role="status">Loading weather for {city.name}…</p>}

        {error && !loading && (
          <div role="alert" className="status status--error">
            <p>Couldn’t load weather: {error}</p>
            <button type="button" className="btn" onClick={retry}>Try again</button>
          </div>
        )}

        {data && !loading && <WeatherCard city={city} weather={data} />}
      </div>
    </section>
  );
}
