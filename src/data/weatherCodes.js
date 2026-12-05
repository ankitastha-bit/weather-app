// WMO weather interpretation codes used by Open-Meteo.
const MAP = [
  [[0], "Clear sky", "☀️"],
  [[1], "Mostly clear", "🌤️"],
  [[2], "Partly cloudy", "⛅"],
  [[3], "Overcast", "☁️"],
  [[45, 48], "Fog", "🌫️"],
  [[51, 53, 55, 56, 57], "Drizzle", "🌦️"],
  [[61, 63, 65, 66, 67], "Rain", "🌧️"],
  [[71, 73, 75, 77], "Snow", "❄️"],
  [[80, 81, 82], "Rain showers", "🌧️"],
  [[85, 86], "Snow showers", "🌨️"],
  [[95, 96, 99], "Thunderstorm", "⛈️"],
];

export function describeWeather(code) {
  const hit = MAP.find(([codes]) => codes.includes(code));
  return hit ? { label: hit[1], icon: hit[2] } : { label: "Unknown", icon: "🌡️" };
}
