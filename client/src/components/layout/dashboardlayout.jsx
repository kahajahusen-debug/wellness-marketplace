import React from 'react';
import { useAuthContext } from '../../contexts/authcontext';
import { ShieldCheck, User, UserCheck, ShieldAlert, Sparkles, HeartHandshake, FileBadge } from 'lucide-react';

export const DashboardLayout = ({ children, activeTab, setActiveTab }) => {
  const { currentRole, switchRole, user } = useAuthContext();

  const getRoleBadgeStyle = (role) => {
    switch (role) {
      case 'admin':
        return 'clay-badge-orange';
      case 'practitioner':
        return 'clay-badge-forest';
      case 'user':
      default:
        return 'clay-badge-sand';
    }
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--sand-base)' }}>
      {/* Top Clay Navigation Header */}
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'var(--warm-beige-base)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.6)',
          boxShadow: '0 8px 16px rgba(197, 182, 148, 0.35)',
          padding: '0.85rem 1.75rem'
        }}
      >
        <div style={{ maxWidth: '1280px', margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          
          {/* Brand Logo & Tagline */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <div
              className="clay-card-subtle"
              style={{
                width: '46px',
                height: '46px',
                borderRadius: 'var(--radius-md)',
                backgroundColor: 'var(--burnt-orange-base)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: 'var(--clay-orange-shadow)'
              }}
            >
              <HeartHandshake size={26} />
            </div>
            <div>
              <h1 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--forest-green-base)', lineHeight: 1.1 }}>
                Navrow
              </h1>
              <span className="highlight-text" style={{ fontSize: '0.7rem', color: 'var(--burnt-orange-base)', fontWeight: 700 }}>
                Practitioner Verification Platform
              </span>
            </div>
          </div>

          {/* Navigation Links */}
          <nav style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              onClick={() => setActiveTab('onboarding')}
              className={activeTab === 'onboarding' ? 'clay-button-accent' : 'clay-button-secondary'}
              style={{ padding: '0.55rem 1.15rem', fontSize: '0.875rem' }}
            >
              <FileBadge size={16} /> Practitioner Onboarding
            </button>

            <button
              onClick={() => setActiveTab('verification')}
              className={activeTab === 'verification' ? 'clay-button-accent' : 'clay-button-secondary'}
              style={{ padding: '0.55rem 1.15rem', fontSize: '0.875rem' }}
            >
              <ShieldCheck size={16} /> Admin Verification Portal
            </button>

            <button
              onClick={() => setActiveTab('marketplace')}
              className={activeTab === 'marketplace' ? 'clay-button-accent' : 'clay-button-secondary'}
              style={{ padding: '0.55rem 1.15rem', fontSize: '0.875rem' }}
            >
              <Sparkles size={16} /> Verified Directory (User View)
            </button>
          </nav>

          {/* Live Persona Role Switcher */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--forest-green-base)', opacity: 0.8 }}>
              Active Role:
            </span>
            <div
              className="clay-card-subtle"
              style={{
                display: 'flex',
                padding: '0.25rem',
                gap: '0.25rem',
                backgroundColor: 'var(--sand-base)'
              }}
            >
              <button
                onClick={() => switchRole('user')}
                style={{
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: currentRole === 'user' ? 'var(--forest-green-base)' : 'transparent',
                  color: currentRole === 'user' ? '#FFFFFF' : 'var(--forest-green-base)',
                  transition: 'all 0.2s'
                }}
              >
                User
              </button>
              <button
                onClick={() => switchRole('practitioner')}
                style={{
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: currentRole === 'practitioner' ? 'var(--forest-green-base)' : 'transparent',
                  color: currentRole === 'practitioner' ? '#FFFFFF' : 'var(--forest-green-base)',
                  transition: 'all 0.2s'
                }}
              >
                Practitioner
              </button>
              <button
                onClick={() => switchRole('admin')}
                style={{
                  border: 'none',
                  borderRadius: 'var(--radius-sm)',
                  padding: '0.35rem 0.75rem',
                  fontSize: '0.8rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  backgroundColor: currentRole === 'admin' ? 'var(--burnt-orange-base)' : 'transparent',
                  color: currentRole === 'admin' ? '#FFFFFF' : 'var(--forest-green-base)',
                  transition: 'all 0.2s'
                }}
              >
                Admin
              </button>
            </div>
          </div>
        </div>
      </header>


      {/* Main Content Viewport */}
      <main style={{ flex: 1, padding: '2.5rem 1.5rem', maxWidth: '1280px', width: '100%', margin: '0 auto' }}>
        {children}
      </main>

      {/* Clay Footer */}
      <footer
        style={{
          backgroundColor: 'var(--warm-beige-base)',
          borderTop: '1px solid rgba(255, 255, 255, 0.6)',
          padding: '1.5rem 1.75rem',
          marginTop: 'auto'
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '1rem',
            fontSize: '0.85rem',
            color: 'var(--forest-green-base)'
          }}
        >
          <div>
            <p style={{ fontWeight: 600 }}>Navrow Wellness Marketplace © 2026</p>
            <p style={{ opacity: 0.7, fontSize: '0.8rem' }}>Practitioner Verification & Credentialing Engine</p>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span className="clay-badge clay-badge-forest">Verification Protocol v2.4</span>
          </div>
        </div>
      </footer>
    </div>
  );
};
