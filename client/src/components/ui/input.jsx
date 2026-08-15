import React from 'react';

export const Input = ({
  label,
  type = 'text',
  placeholder,
  value,
  onChange,
  error,
  icon: Icon,
  required = false,
  className = '',
  rows,
  options, // Array of { value, label } for select inputs
  ...props
}) => {
  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      {label && (
        <label className="text-sm font-semibold text-forest-green flex items-center justify-between">
          <span>
            {label} {required && <span style={{ color: 'var(--burnt-orange-base)' }}>*</span>}
          </span>
        </label>
      )}

      <div style={{ position: 'relative', width: '100%' }}>
        {Icon && (
          <div
            style={{
              position: 'absolute',
              left: '1rem',
              top: rows ? '1rem' : '50%',
              transform: rows ? 'none' : 'translateY(-50%)',
              color: 'var(--forest-green-base)',
              opacity: 0.6,
              pointerEvents: 'none',
              display: 'flex',
              alignItems: 'center'
            }}
          >
            <Icon size={18} />
          </div>
        )}

        {type === 'select' ? (
          <select
            value={value}
            onChange={onChange}
            className="clay-input"
            style={{
              paddingLeft: Icon ? '2.75rem' : '1.25rem',
              appearance: 'none',
              backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%231E3A2B' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><path d='m6 9 6 6 6-6'/></svg>")`,
              backgroundRepeat: 'no-repeat',
              backgroundPosition: 'right 1rem center'
            }}
            {...props}
          >
            {options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : rows ? (
          <textarea
            rows={rows}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="clay-input"
            style={{ paddingLeft: Icon ? '2.75rem' : '1.25rem', resize: 'vertical' }}
            {...props}
          />
        ) : (
          <input
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className="clay-input"
            style={{ paddingLeft: Icon ? '2.75rem' : '1.25rem' }}
            {...props}
          />
        )}
      </div>

      {error && (
        <p style={{ color: 'var(--status-rejected)', fontSize: '0.85rem', marginTop: '0.25rem', fontWeight: '500' }}>
          {error}
        </p>
      )}
    </div>
  );
};
