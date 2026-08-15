import React, { useState } from 'react';
import { usePractitioner } from '../hooks/usepractitioner';
import { SpecializationSelector } from '../components/specializationselector';
import { PractitionerDetails } from '../components/practitionerdetails';
import { Modal } from '../../../components/ui/modal';
import { Button } from '../../../components/ui/button';
import { ShieldCheck, Star, MapPin, Calendar, CheckCircle2, Sparkles, Filter } from 'lucide-react';

export const PractitionerProfilePage = () => {
  const { practitioners } = usePractitioner();
  const [selectedSpecializations, setSelectedSpecializations] = useState([]);
  const [activePractitioner, setActivePractitioner] = useState(null);
  const [bookingModal, setBookingModal] = useState(null);

  const verifiedPractitioners = practitioners.filter((p) => p.verificationStatus === 'verified');

  const filteredPractitioners = verifiedPractitioners.filter((p) => {
    if (selectedSpecializations.length === 0) return true;
    return p.specializations?.some((spec) => selectedSpecializations.includes(spec));
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Marketplace Banner */}
      <div className="clay-card" style={{ padding: '2.5rem', backgroundColor: 'var(--warm-beige-base)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="clay-badge clay-badge-forest" style={{ marginBottom: '0.6rem' }}>
              <ShieldCheck size={14} /> BOARD VERIFIED DIRECTORY
            </span>
            <h1 style={{ fontSize: '2.2rem', color: 'var(--forest-green-base)', marginBottom: '0.4rem' }}>
              Discover Verified Therapy Practitioners
            </h1>
            <p style={{ fontSize: '1rem', color: 'var(--forest-green-base)', opacity: 0.85, maxWidth: '680px' }}>
              Every practitioner listed below has undergone clinical license verification, educational qualification audit, and medical council authentication.
            </p>
          </div>

          <div className="clay-card-subtle" style={{ padding: '1.25rem 1.75rem', backgroundColor: 'var(--sand-light)', textAlign: 'center' }}>
            <span className="highlight-text" style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--burnt-orange-base)', display: 'block' }}>
              {verifiedPractitioners.length}
            </span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--forest-green-base)' }}>
              AUTHENTICATED THERAPISTS
            </span>
          </div>
        </div>
      </div>

      {/* Filter by Specialization */}
      <div className="clay-card-subtle" style={{ padding: '1.25rem 1.5rem', backgroundColor: 'var(--warm-beige-light)' }}>
        <SpecializationSelector
          selected={selectedSpecializations}
          onChange={setSelectedSpecializations}
          label="Filter Therapists by Specialization:"
        />
      </div>

      {/* Verified Practitioner Cards Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.75rem' }}>
        {filteredPractitioners.map((prac) => (
          <div
            key={prac.id}
            className="clay-card"
            style={{
              padding: '1.75rem',
              backgroundColor: 'var(--warm-beige-light)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
              transition: 'all 0.25s ease'
            }}
          >
            <div>
              {/* Card Header */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  <div
                    className="clay-card-subtle"
                    style={{
                      width: '60px',
                      height: '60px',
                      borderRadius: 'var(--radius-md)',
                      backgroundColor: 'var(--forest-green-base)',
                      color: '#FFFFFF',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 800,
                      fontSize: '1.35rem'
                    }}
                  >
                    {prac.fullName.charAt(0)}
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.25rem', color: 'var(--forest-green-base)' }}>{prac.fullName}</h3>
                    <p style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--burnt-orange-base)' }}>
                      {prac.title}
                    </p>
                  </div>
                </div>

                <span className="clay-badge clay-badge-forest" style={{ fontSize: '0.7rem' }}>
                  <ShieldCheck size={12} /> VERIFIED
                </span>
              </div>

              {/* Badges */}
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {prac.specializations?.map((spec) => (
                  <span key={spec} className="clay-badge clay-badge-sand" style={{ fontSize: '0.75rem' }}>
                    {spec}
                  </span>
                ))}
              </div>

              {/* Location & Experience */}
              <div style={{ fontSize: '0.85rem', color: 'var(--forest-green-base)', opacity: 0.85, marginBottom: '1.25rem' }}>
                <p style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                  <MapPin size={14} /> {prac.clinicName}, {prac.city}
                </p>
                <p style={{ marginTop: '0.2rem' }}>
                  <strong>{prac.experienceYears} Years</strong> Clinical Practice • Reg: {prac.licenseNumber}
                </p>
              </div>
            </div>

            {/* Actions Footer */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '1rem', borderTop: '1px solid rgba(30, 58, 43, 0.1)' }}>
              <div>
                <span className="highlight-text" style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--forest-green-base)' }}>
                  {prac.consultationFee}
                </span>
                <span style={{ fontSize: '0.75rem', display: 'block', opacity: 0.7 }}>per session</span>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <Button variant="secondary" size="sm" onClick={() => setActivePractitioner(prac)}>
                  View Profile
                </Button>
                <Button variant="accent" size="sm" icon={Calendar} onClick={() => setBookingModal(prac)}>
                  Book Session
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Practitioner Full Profile Modal */}
      {activePractitioner && (
        <Modal
          isOpen={!!activePractitioner}
          onClose={() => setActivePractitioner(null)}
          title={`Verified Practitioner: ${activePractitioner.fullName}`}
          footer={
            <Button variant="accent" icon={Calendar} onClick={() => { setBookingModal(activePractitioner); setActivePractitioner(null); }}>
              Proceed to Book Session
            </Button>
          }
        >
          <PractitionerDetails practitioner={activePractitioner} />
        </Modal>
      )}

      {/* Session Booking Modal */}
      {bookingModal && (
        <Modal
          isOpen={!!bookingModal}
          onClose={() => setBookingModal(null)}
          title={`Book Therapy Session with ${bookingModal.fullName}`}
          footer={
            <Button variant="primary" icon={CheckCircle2} onClick={() => setBookingModal(null)}>
              Confirm Therapy Appointment
            </Button>
          }
        >
          <div style={{ textAlign: 'center', padding: '1rem 0' }}>
            <Sparkles size={48} style={{ color: 'var(--burnt-orange-base)', margin: '0 auto 1rem auto' }} />
            <h3 style={{ fontSize: '1.2rem', color: 'var(--forest-green-base)', marginBottom: '0.4rem' }}>
              Confirm Consultation Appointment
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--forest-green-base)', opacity: 0.8, marginBottom: '1.5rem' }}>
              You are booking a direct consultation with verified practitioner <strong>{bookingModal.fullName}</strong> at {bookingModal.clinicName}.
            </p>

            <div className="clay-card-subtle" style={{ padding: '1.25rem', backgroundColor: 'var(--sand-light)', textAlign: 'left' }}>
              <p style={{ fontSize: '0.9rem' }}><strong>Practitioner:</strong> {bookingModal.fullName}</p>
              <p style={{ fontSize: '0.9rem' }}><strong>Verified License:</strong> {bookingModal.licenseNumber}</p>
              <p style={{ fontSize: '0.9rem' }}><strong>Consultation Fee:</strong> {bookingModal.consultationFee}</p>
              <p style={{ fontSize: '0.9rem' }}><strong>Location:</strong> {bookingModal.clinicName}, {bookingModal.city}</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
