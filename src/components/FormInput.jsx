    export default function FormInput({
  label,
  type = "text",
  placeholder = "",
  value,
  onChange,
  required = false
}) {
  return (
    <div className="field">
      {label && <div className="label">{label}{required ? " *" : ""}</div>}
      <input
        className="input"
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange?.(e.target.value)}
        required={required}
      />
    </div>
  );
}
