import React from 'react';

export const FormField = ({ label, hint, children, required }) => {
  return (
    <div style={{ marginBottom: '1.25rem', width: '100%' }}>
      {label && (
        <label
          style={{
            display: 'block',
            fontWeight: 600,
            fontSize: '0.925rem',
            color: 'var(--forest-green-base)',
            marginBottom: '0.35rem'
          }}
        >
          {label} {required && <span style={{ color: 'var(--burnt-orange-base)' }}>*</span>}
        </label>
      )}
      {children}
      {hint && (
        <p style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7, marginTop: '0.3rem' }}>
          {hint}
        </p>
      )}
    </div>
  );
};
