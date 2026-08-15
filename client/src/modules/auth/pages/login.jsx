import React from 'react';
import { LoginForm } from '../components/loginform';
import { useAuthContext } from '../../../contexts/authcontext';
import { Shield } from 'lucide-react';

export const LoginPage = () => {
  const { login } = useAuthContext();

  const handleLogin = (data) => {
    login(data.email, data.password, data.role);
  };

  return (
    <div style={{ maxWidth: '440px', margin: '2rem auto' }} className="clay-card">
      <div style={{ padding: '2rem' }}>
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div
            style={{
              width: '56px',
              height: '56px',
              borderRadius: '50%',
              backgroundColor: 'var(--warm-beige-light)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 1rem auto',
              color: 'var(--burnt-orange-base)'
            }}
          >
            <Shield size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem' }}>Sign In to Portal</h2>
          <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>Practitioner Onboarding & Verification Engine</p>
        </div>
        <LoginForm onLoginSuccess={handleLogin} />
      </div>
    </div>
  );
};
