import { createContext, useContext, useEffect, useMemo } from "react";
import useLocalStorage from "../hooks/useLocalStorage.js";

const SettingsContext = createContext(null);

export function SettingsProvider({ children }) {
  const [unit, setUnit] = useLocalStorage("weather:unit", "C"); // "C" | "F"
  const [theme, setTheme] = useLocalStorage("weather:theme", "light"); // "light" | "dark"
  const [city, setCity] = useLocalStorage("weather:city", "London");

  // Reflect theme on <html> so CSS variables switch globally.
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  const value = useMemo(
    () => ({
      unit,
      theme,
      city,
      setCity,
      toggleUnit: () => setUnit((u) => (u === "C" ? "F" : "C")),
      toggleTheme: () => setTheme((t) => (t === "light" ? "dark" : "light")),
    }),
    [unit, theme, city, setCity, setUnit, setTheme]
  );

  return <SettingsContext.Provider value={value}>{children}</SettingsContext.Provider>;
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error("useSettings must be used inside <SettingsProvider>");
  return ctx;
}
