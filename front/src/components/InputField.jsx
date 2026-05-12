import React from 'react';

// Component reutilitzable per camps de formulari
function InputField({ label, type, value, onChange, required, disabled, options }) {
  return (
    <div className="form-group">
      <label>{label} {required && '*'}</label>
      {/* Si hi ha opcions, renderitzar un select */}
      {options ? (
        <select value={value} onChange={onChange} required={required} disabled={disabled}>
          <option value="">Selecciona...</option>
          {options.map((opt) => (
            <option key={opt.value || opt} value={opt.value || opt}>
              {opt.label || opt}
            </option>
          ))}
        </select>
      ) : type === 'textarea' ? (
        <textarea value={value} onChange={onChange} required={required} rows="4" />
      ) : (
        <input
          type={type || 'text'}
          value={value}
          onChange={onChange}
          required={required}
          disabled={disabled}
        />
      )}
    </div>
  );
}

export default InputField;
