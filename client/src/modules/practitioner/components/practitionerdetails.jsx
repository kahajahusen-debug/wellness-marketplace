import React from 'react';
import { ShieldCheck, MapPin, Award, BookOpen, Clock, FileCheck, CheckCircle, ExternalLink } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export const PractitionerDetails = ({ practitioner, onInspectDocs, showActions = false, onApprove, onReject }) => {
  if (!practitioner) return null;

  return (
    <div className="clay-card" style={{ padding: '2rem', backgroundColor: 'var(--warm-beige-light)' }}>
      {/* Header Profile Section */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem', marginBottom: '1.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1.25rem' }}>
          <div
            className="clay-card-subtle"
            style={{
              width: '80px',
              height: '80px',
              borderRadius: 'var(--radius-md)',
              backgroundColor: 'var(--warm-beige-base)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 800,
              fontSize: '1.75rem',
              color: 'var(--forest-green-base)',
              boxShadow: 'var(--clay-card-shadow)',
              flexShrink: 0
            }}
          >
            {practitioner.fullName ? practitioner.fullName.charAt(0) : 'P'}
          </div>

          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <h2 style={{ fontSize: '1.6rem', color: 'var(--forest-green-base)' }}>{practitioner.fullName}</h2>
              {practitioner.verificationStatus === 'verified' && (
                <span className="clay-badge clay-badge-forest">
                  <ShieldCheck size={14} /> VERIFIED
                </span>
              )}
            </div>
            <p style={{ fontWeight: 600, color: 'var(--burnt-orange-base)', fontSize: '1rem', marginTop: '0.15rem' }}>
              {practitioner.title}
            </p>
            <p style={{ fontSize: '0.875rem', color: 'var(--forest-green-base)', opacity: 0.8, display: 'flex', alignItems: 'center', gap: '0.35rem', marginTop: '0.25rem' }}>
              <MapPin size={15} /> {practitioner.clinicName} • {practitioner.city}
            </p>
          </div>
        </div>

        <div style={{ textAlign: 'right' }}>
          <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--burnt-orange-base)', display: 'block' }}>
            SESSION FEE:
          </span>
          <span className="highlight-text" style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--forest-green-base)' }}>
            {practitioner.consultationFee}
          </span>
          <span style={{ display: 'block', fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>
            {practitioner.experienceYears} Years Clinical Exp.
          </span>
        </div>
      </div>

      {/* Specialization Badges */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ fontSize: '0.9rem', color: 'var(--forest-green-base)', marginBottom: '0.6rem', opacity: 0.85 }}>
          SPECIALIZATIONS & THERAPIES
        </h4>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          {practitioner.specializations?.map((spec) => (
            <span key={spec} className="clay-badge clay-badge-orange">
              {spec}
            </span>
          ))}
        </div>
      </div>

      {/* Clinical Credentials Card */}
      <div
        className="clay-card-subtle"
        style={{
          padding: '1.25rem 1.5rem',
          backgroundColor: 'var(--sand-light)',
          marginBottom: '1.5rem',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
          gap: '1.25rem'
        }}
      >
        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--forest-green-base)', opacity: 0.75, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <Award size={14} /> CLINICAL LICENSE NUMBER
          </span>
          <p className="highlight-text" style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--forest-green-base)', marginTop: '0.2rem' }}>
            {practitioner.licenseNumber}
          </p>
        </div>

        <div>
          <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--forest-green-base)', opacity: 0.75, display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <BookOpen size={14} /> ISSUING MEDICAL COUNCIL
          </span>
          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--forest-green-base)', marginTop: '0.2rem' }}>
            {practitioner.issuingCouncil}
          </p>
        </div>
      </div>

      {/* Practitioner Bio */}
      <div style={{ marginBottom: '1.5rem' }}>
        <h4 style={{ fontSize: '0.95rem', color: 'var(--forest-green-base)', marginBottom: '0.4rem' }}>
          Professional Background & Bio
        </h4>
        <p style={{ fontSize: '0.925rem', color: 'var(--forest-green-base)', opacity: 0.9, lineHeight: 1.6 }}>
          {practitioner.bio}
        </p>
      </div>

      {/* Submitted Documents Inspection List */}
      {practitioner.documents && (
        <div style={{ marginBottom: '1.75rem' }}>
          <h4 style={{ fontSize: '0.95rem', color: 'var(--forest-green-base)', marginBottom: '0.6rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <FileCheck size={16} /> Submitted Qualification Documents
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {practitioner.documents.map((doc, idx) => (
              <div
                key={idx}
                className="clay-card-subtle"
                style={{
                  padding: '0.75rem 1rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  backgroundColor: 'var(--warm-beige-base)'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                  <CheckCircle size={16} style={{ color: 'var(--forest-green-base)' }} />
                  <div>
                    <span style={{ fontWeight: 600, fontSize: '0.875rem' }}>{doc.name}</span>
                    <span style={{ fontSize: '0.75rem', opacity: 0.7, marginLeft: '0.5rem' }}>({doc.type})</span>
                  </div>
                </div>
                {onInspectDocs && (
                  <button
                    onClick={() => onInspectDocs(doc)}
                    style={{
                      border: 'none',
                      background: 'none',
                      color: 'var(--burnt-orange-base)',
                      fontWeight: 700,
                      fontSize: '0.8rem',
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.2rem'
                    }}
                  >
                    Preview Document <ExternalLink size={12} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Admin Review Actions */}
      {showActions && (
        <div
          style={{
            paddingTop: '1.25rem',
            borderTop: '1px solid rgba(30, 58, 43, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'flex-end',
            gap: '1rem'
          }}
        >
          <Button variant="danger" onClick={() => onReject(practitioner.id)}>
            Reject Application
          </Button>
          <Button variant="accent" onClick={() => onApprove(practitioner.id)}>
            Approve & Grant Verification Badge
          </Button>
        </div>
      )}
    </div>
  );
};
