export default function FormField({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder,
  required = false,
  disabled = false,
  rows = 3,
  options = [],
  helpText,
  error,
  checked,
  autoComplete,
}) {
  if (type === 'checkbox') {
    return (
      <label className="adm-field adm-field--checkbox">
        <input
          type="checkbox"
          name={name}
          checked={Boolean(checked)}
          onChange={onChange}
          disabled={disabled}
        />
        <span>{label}</span>
        {helpText && <small className="adm-field__help">{helpText}</small>}
      </label>
    );
  }

  return (
    <label className="adm-field">
      <span className="adm-field__label">
        {label}
        {required && <span className="adm-field__req">*</span>}
      </span>

      {type === 'textarea' ? (
        <textarea
          name={name}
          value={value ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          rows={rows}
          className="adm-input"
        />
      ) : type === 'select' ? (
        <select
          name={name}
          value={value ?? ''}
          onChange={onChange}
          required={required}
          disabled={disabled}
          className="adm-input"
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          type={type}
          name={name}
          value={value ?? ''}
          onChange={onChange}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          className="adm-input"
        />
      )}

      {helpText && !error && <small className="adm-field__help">{helpText}</small>}
      {error && <small className="adm-field__error">{error}</small>}
    </label>
  );
}
