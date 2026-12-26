import React from 'react';

export default function Input({
  label, type = 'text', name, value, onChange, placeholder,
  error, icon: Icon, required, disabled, helper, className = ''
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>
          {label} {required && <span className="text-rose-400">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" style={{ color: 'var(--text-faint)' }}>
            <Icon size={16} />
          </div>
        )}
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          required={required}
          className={`input-field ${Icon ? 'pl-10' : ''} ${error ? 'border-rose-500/50 focus:ring-rose-500/30' : ''} ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        />
      </div>
      {error && <p className="text-xs text-rose-400 flex items-center gap-1">⚠ {error}</p>}
      {helper && !error && <p className="text-xs" style={{ color: 'var(--text-faint)' }}>{helper}</p>}
    </div>
  );
}
