# Skyline Weather

A responsive, client-side, multi-page weather app built with **React 18**, **React Router 6** and **Vite**.

## Features

- **Routing**: `/` (weather dashboard), `/about` (build stack), `/contact` (accessible form). A shared `<Navbar>` navigates without full page reloads.
- **Live data**: weather loads on first mount and reloads automatically whenever a different city is picked from the dropdown (7 cities included).
- **Persistent settings**: temperature unit (°C/°F), theme (light/dark) and last selected city are saved to `localStorage` and restored on reload.
- **Resilient fetching**: loading and error states, a retry button, and request cancellation (`AbortController`) so quick city switching can't show stale data.

## API choice: Open-Meteo

[Open-Meteo](https://open-meteo.com/) was chosen because it is a free REST API that needs **no API key**, supports browser CORS requests, and returns temperature, humidity, WMO weather codes and wind in one call. This means the project runs immediately after cloning, with nothing to sign up for.

Endpoint used:

```
GET https://api.open-meteo.com/v1/forecast
    ?latitude=51.5072&longitude=-0.1276
    &current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m
    &timezone=auto
```

Open-Meteo's free tier is for non-commercial use. Check their terms before using it commercially.

### Using OpenWeatherMap instead (optional)

Only `src/services/weatherApi.js` talks to the network. To switch providers, replace `fetchCurrentWeather` so it returns the same shape (`tempC`, `humidity`, `windKmh`, `condition`, `icon`, `updatedAt`). OpenWeatherMap requires a key, which you would put in a `.env` file as `VITE_OWM_KEY` and read via `import.meta.env.VITE_OWM_KEY`.

## Getting started

Requires **Node.js 18+**.

```bash
npm install        # install dependencies
npm run dev        # start dev server at http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

### Windows (PowerShell) quick start

```powershell
Expand-Archive weather-app.zip -DestinationPath .
cd weather-app
npm install
npm run dev
```

Run `npm install` and `npm run dev` as two separate commands, from the folder that contains `package.json`.

## Environment variables

None are required. `.env.example` documents one optional override:

| Variable | Required | Purpose |
| --- | --- | --- |
| `VITE_WEATHER_API_URL` | No | Override the Open-Meteo base URL (e.g. a proxy). |

Vite only exposes variables prefixed with `VITE_` to client code. Never put secret keys in a client-side app, because they are visible in the browser.

## Project structure

```
src/
├── main.jsx                 # Router + settings provider bootstrap
├── App.jsx                  # Route table
├── index.css                # Theme tokens and styles
├── components/              # Navbar, CitySelect, UnitToggle, WeatherCard
├── pages/                   # Home, About, Contact
├── context/SettingsContext  # unit / theme / city shared across routes
├── hooks/
│   ├── useLocalStorage.js   # state mirrored to localStorage
│   └── useWeather.js        # fetch lifecycle (loading / error / retry)
├── services/weatherApi.js   # the only file that calls the API
└── data/                    # city list, weather code lookup
```

## Avoiding infinite render loops

- `useWeather` depends only on primitives (`lat`, `lon`, a retry counter), never on objects or functions created during render.
- `useLocalStorage` reads storage once through a lazy `useState` initialiser and writes only when `key` or `value` changes.
- The settings context value is memoised with `useMemo`.

## Deploying

`npm run build` outputs static files to `dist/`. Because the app uses `BrowserRouter`, configure your host to serve `index.html` for unknown paths (a "single-page app" fallback), otherwise refreshing `/about` returns a 404.
