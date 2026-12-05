const STACK = [
  ["React 18", "Component UI, hooks for state and effects."],
  ["React Router 6", "Client-side routing between Weather, About and Contact."],
  ["Vite", "Dev server and production bundler."],
  ["Open-Meteo API", "Free REST weather data. No API key required."],
  ["localStorage", "Keeps your city, theme and temperature unit between visits."],
  ["Plain CSS", "Custom properties drive the light and dark themes."],
];

export default function About() {
  return (
    <section className="panel prose">
      <h1>About this app</h1>
      <p>
        Skyline is a small client-side weather app. It runs entirely in your
        browser and talks directly to a public weather API.
      </p>
      <h2>Build stack</h2>
      <ul className="stack-list">
        {STACK.map(([name, desc]) => (
          <li key={name}>
            <strong>{name}</strong>
            <span>{desc}</span>
          </li>
        ))}
      </ul>
      <h2>How it works</h2>
      <p>
        Choosing a city triggers a fetch for its current temperature, humidity
        and conditions. Your settings are saved to localStorage the moment you
        change them.
      </p>
    </section>
  );
}
