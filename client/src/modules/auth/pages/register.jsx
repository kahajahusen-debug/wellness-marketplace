import React from 'react';
import { RegisterForm } from '../components/registerform';
import { useAuthContext } from '../../../contexts/authcontext';
import { UserPlus } from 'lucide-react';

export const RegisterPage = () => {
  const { login } = useAuthContext();

  const handleRegister = (data) => {
    login(data.email, data.password, data.role);
  };

  return (
    <div style={{ maxWidth: '460px', margin: '2rem auto' }} className="clay-card">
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
              color: 'var(--forest-green-base)'
            }}
          >
            <UserPlus size={28} />
          </div>
          <h2 style={{ fontSize: '1.5rem' }}>Create Account</h2>
          <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>Join the Verified Therapy Network</p>
        </div>
        <RegisterForm onRegisterSuccess={handleRegister} />
      </div>
    </div>
  );
};
