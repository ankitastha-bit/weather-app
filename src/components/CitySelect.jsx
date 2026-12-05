import { CITIES } from "../data/cities.js";

export default function CitySelect({ value, onChange }) {
  return (
    <div className="field">
      <label htmlFor="city-select">City</label>
      <select id="city-select" value={value} onChange={(e) => onChange(e.target.value)}>
        {CITIES.map((c) => (
          <option key={c.name} value={c.name}>
            {c.name}, {c.country}
          </option>
        ))}
      </select>
    </div>
  );
}
