import { useSettings } from "../context/SettingsContext.jsx";

export default function UnitToggle() {
  const { unit, toggleUnit } = useSettings();
  return (
    <div className="field">
      <span id="unit-label">Temperature unit</span>
      <button
        type="button"
        role="switch"
        aria-checked={unit === "F"}
        aria-labelledby="unit-label"
        className="segmented"
        onClick={toggleUnit}
      >
        <span className={unit === "C" ? "on" : ""}>°C</span>
        <span className={unit === "F" ? "on" : ""}>°F</span>
      </button>
    </div>
  );
}
