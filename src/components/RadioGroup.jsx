export default function RadioGroup({ label, name, options = [], value, onChange }) {
  return (
    <div className="field">
      {label && <div className="label">{label}</div>}
      <div className="radio-row">
        {options.map(opt => (
          <label key={opt.value}>
            <input
              type="radio"
              name={name}
              value={opt.value}
              checked={value === opt.value}
              onChange={(e) => onChange?.(e.target.value)}
              style={{ marginRight: 8 }}
            />
            {opt.label}
          </label>
        ))}
      </div>
    </div>
  );
}
