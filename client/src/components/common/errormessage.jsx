import React from 'react';
import { AlertTriangle, XCircle } from 'lucide-react';

export const ErrorMessage = ({ title = 'Verification Notice', message, type = 'error' }) => {
  if (!message) return null;

  const isError = type === 'error';
  const bgColor = isError ? 'rgba(198, 40, 40, 0.08)' : 'rgba(224, 159, 62, 0.12)';
  const borderColor = isError ? 'var(--status-rejected)' : 'var(--status-pending)';
  const iconColor = isError ? 'var(--status-rejected)' : 'var(--burnt-orange-base)';

  return (
    <div
      className="clay-card-subtle"
      style={{
        backgroundColor: bgColor,
        borderLeft: `4px solid ${borderColor}`,
        padding: '1rem 1.25rem',
        marginBottom: '1.25rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.85rem'
      }}
    >
      <div style={{ color: iconColor, marginTop: '0.15rem' }}>
        {isError ? <XCircle size={22} /> : <AlertTriangle size={22} />}
      </div>
      <div>
        <h4 style={{ fontSize: '0.95rem', fontWeight: 700, color: 'var(--forest-green-base)', marginBottom: '0.2rem' }}>
          {title}
        </h4>
        <p style={{ fontSize: '0.875rem', color: 'var(--forest-green-base)', opacity: 0.9 }}>{message}</p>
      </div>
    </div>
  );
};
