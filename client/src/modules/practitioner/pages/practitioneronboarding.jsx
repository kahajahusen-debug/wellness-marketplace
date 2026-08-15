import React, { useState } from 'react';
import { PractitionerForm } from '../components/practitionerform';
import { VerificationStatus } from '../components/verificationstatus';
import { usePractitioner } from '../hooks/usepractitioner';
import { ShieldCheck, FileText, CheckCircle2, Sparkles } from 'lucide-react';
import { Button } from '../../../components/ui/button';

export const PractitionerOnboardingPage = () => {
  const { submitApplication } = usePractitioner();
  const [submittedPractitioner, setSubmittedPractitioner] = useState(null);

  const handleFormSubmit = (data) => {
    const created = submitApplication(data);
    setSubmittedPractitioner(created);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Hero Welcome Banner */}
      <div className="clay-card" style={{ padding: '2rem 2.5rem', backgroundColor: 'var(--warm-beige-base)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="clay-badge clay-badge-orange" style={{ marginBottom: '0.6rem' }}>
              PRACTITIONER ONBOARDING MODULE
            </span>
            <h1 style={{ fontSize: '2rem', color: 'var(--forest-green-base)', marginBottom: '0.4rem' }}>
              Join the Verified Therapy Network
            </h1>
            <p style={{ fontSize: '1rem', color: 'var(--forest-green-base)', opacity: 0.85, maxWidth: '650px' }}>
              Complete your practitioner credentials registration to undergo verification. Verified practitioners receive verified trust badges and client booking eligibility.
            </p>
          </div>

          <div
            className="clay-card-subtle"
            style={{
              padding: '1.25rem',
              backgroundColor: 'var(--sand-light)',
              display: 'flex',
              alignItems: 'center',
              gap: '1rem'
            }}
          >
            <div
              style={{
                width: '48px',
                height: '48px',
                borderRadius: '50%',
                backgroundColor: 'var(--forest-green-base)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <ShieldCheck size={26} />
            </div>
            <div>
              <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--burnt-orange-base)', display: 'block' }}>
                VERIFICATION PROTOCOL
              </span>
              <span style={{ fontWeight: 700, fontSize: '0.95rem', color: 'var(--forest-green-base)' }}>
                CCIM & Board Authenticated
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Submitted Status Notification or Onboarding Form */}
      {submittedPractitioner ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <VerificationStatus
            status={submittedPractitioner.verificationStatus}
            practitionerId={submittedPractitioner.id}
            adminNotes={submittedPractitioner.adminNotes}
          />

          <div className="clay-card" style={{ padding: '2rem', textAlign: 'center', backgroundColor: 'var(--warm-beige-light)' }}>
            <h3 style={{ fontSize: '1.4rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              Application Successfully Submitted!
            </h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--forest-green-base)', opacity: 0.8, marginBottom: '1.5rem', maxWidth: '600px', margin: '0 auto 1.5rem auto' }}>
              Your credentials have been securely logged. You can switch to the <strong>Admin Verification Portal</strong> in the top header to simulate verification officer inspection!
            </p>
            <Button variant="accent" onClick={() => setSubmittedPractitioner(null)}>
              Submit Another Application
            </Button>
          </div>
        </div>
      ) : (
        <PractitionerForm onSubmitSuccess={handleFormSubmit} />
      )}
    </div>
  );
};
