import { useState, useEffect } from "react";
import { fetchCurrentWeather } from "../services/weatherApi.js";

/**
 * Loads weather whenever the city's coordinates change.
 * Dependencies are primitives (lat, lon), so the effect cannot loop.
 * AbortController cancels stale requests when the user switches quickly.
 */
export default function useWeather(city) {
  const [state, setState] = useState({ data: null, loading: true, error: null });
  const [retryToken, setRetryToken] = useState(0);
  const { lat, lon } = city;

  useEffect(() => {
    const controller = new AbortController();
    setState((prev) => ({ ...prev, loading: true, error: null }));

    fetchCurrentWeather({ lat, lon }, controller.signal)
      .then((data) => setState({ data, loading: false, error: null }))
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({ data: null, loading: false, error: err.message });
      });

    return () => controller.abort();
  }, [lat, lon, retryToken]);

  return { ...state, retry: () => setRetryToken((n) => n + 1) };
}
