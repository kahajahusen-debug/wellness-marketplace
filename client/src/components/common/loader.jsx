import React from 'react';
import { Loader2 } from 'lucide-react';

export const Loader = ({ text = 'Verifying credentials...' }) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '3rem 1.5rem',
        gap: '1rem'
      }}
    >
      <div
        className="clay-card-subtle"
        style={{
          width: '64px',
          height: '64px',
          borderRadius: '50%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backgroundColor: 'var(--warm-beige-base)',
          color: 'var(--burnt-orange-base)'
        }}
      >
        <Loader2 className="animate-spin" size={32} style={{ animation: 'spin 1.2s linear infinite' }} />
      </div>
      <p
        className="highlight-text"
        style={{
          fontSize: '0.9rem',
          color: 'var(--forest-green-base)',
          fontWeight: 700,
          letterSpacing: '0.06em'
        }}
      >
        {text}
      </p>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};
