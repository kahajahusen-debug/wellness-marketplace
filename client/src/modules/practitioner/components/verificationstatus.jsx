import React from 'react';
import { CheckCircle2, Clock, XCircle, AlertCircle, ShieldCheck } from 'lucide-react';

export const VerificationStatus = ({ status = 'pending', practitionerId, verifiedAt, adminNotes }) => {
  const getStatusConfig = () => {
    switch (status) {
      case 'verified':
        return {
          label: 'VERIFIED PRACTITIONER',
          icon: CheckCircle2,
          badgeClass: 'clay-badge-approved',
          bg: 'rgba(46, 125, 50, 0.08)',
          border: 'var(--status-approved)',
          color: 'var(--status-approved)',
          desc: 'Your clinical credentials and licenses have been fully verified by the Board.'
        };
      case 'in_review':
        return {
          label: 'UNDER BOARD REVIEW',
          icon: Clock,
          badgeClass: 'clay-badge-pending',
          bg: 'rgba(224, 159, 62, 0.12)',
          border: 'var(--status-pending)',
          color: 'var(--burnt-orange-base)',
          desc: 'Verification Officers are inspecting your uploaded credentials with council registries.'
        };
      case 'rejected':
        return {
          label: 'VERIFICATION ACTION REQUIRED',
          icon: XCircle,
          badgeClass: 'clay-badge-rejected',
          bg: 'rgba(198, 40, 40, 0.08)',
          border: 'var(--status-rejected)',
          color: 'var(--status-rejected)',
          desc: 'Application returned for correction. Please review administrator notes below.'
        };
      case 'pending':
      default:
        return {
          label: 'APPLICATION SUBMITTED',
          icon: AlertCircle,
          badgeClass: 'clay-badge-sand',
          bg: 'var(--sand-light)',
          border: 'var(--warm-beige-dark)',
          color: 'var(--forest-green-base)',
          desc: 'Your application has been logged into the verification queue.'
        };
    }
  };

  const config = getStatusConfig();
  const IconComponent = config.icon;

  return (
    <div
      className="clay-card"
      style={{
        padding: '1.75rem',
        backgroundColor: config.bg,
        borderLeft: `6px solid ${config.border}`
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '50%',
              backgroundColor: 'var(--sand-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: config.color,
              boxShadow: 'var(--clay-button-shadow)'
            }}
          >
            <IconComponent size={26} />
          </div>
          <div>
            <span className={`clay-badge ${config.badgeClass}`}>{config.label}</span>
            <p style={{ fontSize: '0.9rem', color: 'var(--forest-green-base)', marginTop: '0.35rem', fontWeight: 600 }}>
              {config.desc}
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span className="highlight-text" style={{ fontSize: '0.8rem', color: 'var(--burnt-orange-base)', display: 'block' }}>
            REGISTRATION ID:
          </span>
          <span className="highlight-text" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest-green-base)' }}>
            {practitionerId || 'PRAC-2026-PENDING'}
          </span>
        </div>
      </div>

      {adminNotes && (
        <div
          className="clay-card-subtle"
          style={{
            marginTop: '1.25rem',
            padding: '1rem 1.25rem',
            backgroundColor: 'var(--warm-beige-light)'
          }}
        >
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--burnt-orange-base)', textTransform: 'uppercase' }}>
            Board Administrator Notes:
          </span>
          <p style={{ fontSize: '0.875rem', color: 'var(--forest-green-base)', marginTop: '0.2rem' }}>
            "{adminNotes}"
          </p>
        </div>
      )}
    </div>
  );
};
