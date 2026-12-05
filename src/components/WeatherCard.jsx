import { useSettings } from "../context/SettingsContext.jsx";

const toDisplay = (tempC, unit) =>
  Math.round(unit === "C" ? tempC : (tempC * 9) / 5 + 32);

export default function WeatherCard({ city, weather }) {
  const { unit } = useSettings();

  return (
    <article className="weather" aria-live="polite">
      <p className="weather__place">{city.name}, {city.country}</p>
      <p className="weather__temp">
        {toDisplay(weather.tempC, unit)}
        <span className="weather__unit">°{unit}</span>
      </p>
      <p className="weather__cond">
        <span aria-hidden="true">{weather.icon}</span> {weather.condition}
      </p>

      <dl className="stats">
        <div>
          <dt>Humidity</dt>
          <dd>{weather.humidity}%</dd>
        </div>
        <div>
          <dt>Wind</dt>
          <dd>{Math.round(weather.windKmh)} km/h</dd>
        </div>
        <div>
          <dt>Updated</dt>
          <dd>{weather.updatedAt.split("T")[1]} local</dd>
        </div>
      </dl>
    </article>
  );
}
