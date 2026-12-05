import { describeWeather } from "../data/weatherCodes.js";

const BASE_URL =
  import.meta.env.VITE_WEATHER_API_URL || "https://api.open-meteo.com/v1/forecast";

/**
 * Fetch current conditions for a coordinate pair from Open-Meteo (no key needed).
 * Temperature is always requested in Celsius; the UI converts for display.
 */
export async function fetchCurrentWeather({ lat, lon }, signal) {
  const params = new URLSearchParams({
    latitude: lat,
    longitude: lon,
    current: "temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m",
    timezone: "auto",
  });

  const res = await fetch(`${BASE_URL}?${params}`, { signal });
  if (!res.ok) throw new Error(`Weather service returned ${res.status}`);

  const data = await res.json();
  const c = data.current;
  if (!c) throw new Error("Weather service returned no current data");

  const { label, icon } = describeWeather(c.weather_code);
  return {
    tempC: c.temperature_2m,
    humidity: c.relative_humidity_2m,
    windKmh: c.wind_speed_10m,
    condition: label,
    icon,
    updatedAt: c.time,
  };
}
