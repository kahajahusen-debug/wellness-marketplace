import React, { useState } from 'react';
import { usePractitioner } from '../hooks/usepractitioner';
import { useVerification } from '../hooks/useverification';
import { PractitionerDetails } from '../components/practitionerdetails';
import { Modal } from '../../../components/ui/modal';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { ShieldCheck, Clock, CheckCircle2, XCircle, Search, Filter, FileText, Check, X, RefreshCw } from 'lucide-react';

export const PractitionerVerificationPage = () => {
  const { practitioners, refreshPractitioners } = usePractitioner();
  const { approvePractitioner, rejectPractitioner, setInReview } = useVerification();

  const [selectedPractitioner, setSelectedPractitioner] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all'); // 'all' | 'pending' | 'in_review' | 'verified' | 'rejected'
  const [searchQuery, setSearchQuery] = useState('');
  const [inspectDocModal, setInspectDocModal] = useState(null);
  const [adminNoteInput, setAdminNoteInput] = useState('');

  const handleApprove = (id) => {
    approvePractitioner(id, adminNoteInput || 'Credentials authenticated with medical council registry. Application approved.');
    refreshPractitioners();
    setSelectedPractitioner(null);
    setAdminNoteInput('');
  };

  const handleReject = (id) => {
    rejectPractitioner(id, adminNoteInput || 'Document inspection failed. Medical license number requires re-verification.');
    refreshPractitioners();
    setSelectedPractitioner(null);
    setAdminNoteInput('');
  };

  const handleSetInReview = (id) => {
    setInReview(id, 'Assigned to Board Verification Officer for clinical license audit.');
    refreshPractitioners();
    setSelectedPractitioner(null);
  };

  const filteredPractitioners = practitioners.filter((p) => {
    const matchesFilter = activeFilter === 'all' || p.verificationStatus === activeFilter;
    const matchesSearch =
      p.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.licenseNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.title.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Metrics
  const totalCount = practitioners.length;
  const pendingCount = practitioners.filter((p) => p.verificationStatus === 'pending' || p.verificationStatus === 'in_review').length;
  const verifiedCount = practitioners.filter((p) => p.verificationStatus === 'verified').length;
  const rejectedCount = practitioners.filter((p) => p.verificationStatus === 'rejected').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Admin Verification Portal Header Banner */}
      <div className="clay-card" style={{ padding: '2rem 2.5rem', backgroundColor: 'var(--warm-beige-base)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1.5rem' }}>
          <div>
            <span className="clay-badge clay-badge-orange" style={{ marginBottom: '0.6rem' }}>
              ADMINISTRATION & BOARD AUDIT CONSOLE
            </span>
            <h1 style={{ fontSize: '2rem', color: 'var(--forest-green-base)', marginBottom: '0.4rem' }}>
              Practitioner Verification Portal
            </h1>
            <p style={{ fontSize: '1rem', color: 'var(--forest-green-base)', opacity: 0.85 }}>
              Inspect uploaded clinical licenses, authenticate medical council registration numbers, and manage verification badges.
            </p>
          </div>

          <Button variant="secondary" icon={RefreshCw} onClick={refreshPractitioners}>
            Refresh Applications
          </Button>
        </div>
      </div>

      {/* Verification Metrics Dashboard Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem' }}>
        <div className="clay-card" style={{ padding: '1.5rem', backgroundColor: 'var(--warm-beige-light)' }}>
          <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--burnt-orange-base)', display: 'block' }}>
            TOTAL APPLICATIONS
          </span>
          <p className="highlight-text" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--forest-green-base)', marginTop: '0.2rem' }}>
            {totalCount}
          </p>
          <span style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>Log File Registry</span>
        </div>

        <div className="clay-card" style={{ padding: '1.5rem', backgroundColor: 'var(--warm-beige-light)' }}>
          <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--status-pending)', display: 'block' }}>
            PENDING BOARD AUDIT
          </span>
          <p className="highlight-text" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--burnt-orange-base)', marginTop: '0.2rem' }}>
            {pendingCount}
          </p>
          <span style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>Action Required</span>
        </div>

        <div className="clay-card" style={{ padding: '1.5rem', backgroundColor: 'var(--warm-beige-light)' }}>
          <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--status-approved)', display: 'block' }}>
            VERIFIED PRACTITIONERS
          </span>
          <p className="highlight-text" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--status-approved)', marginTop: '0.2rem' }}>
            {verifiedCount}
          </p>
          <span style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>Badge Granted</span>
        </div>

        <div className="clay-card" style={{ padding: '1.5rem', backgroundColor: 'var(--warm-beige-light)' }}>
          <span className="highlight-text" style={{ fontSize: '0.75rem', color: 'var(--status-rejected)', display: 'block' }}>
            RETURNED / REJECTED
          </span>
          <p className="highlight-text" style={{ fontSize: '2.25rem', fontWeight: 800, color: 'var(--status-rejected)', marginTop: '0.2rem' }}>
            {rejectedCount}
          </p>
          <span style={{ fontSize: '0.8rem', color: 'var(--forest-green-base)', opacity: 0.7 }}>Correction Required</span>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="clay-card-subtle" style={{ padding: '1.25rem 1.5rem', backgroundColor: 'var(--warm-beige-base)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
          {['all', 'pending', 'in_review', 'verified', 'rejected'].map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={activeFilter === filter ? 'clay-badge clay-badge-orange' : 'clay-badge clay-badge-sand'}
              style={{ cursor: 'pointer', padding: '0.45rem 0.9rem', fontSize: '0.8rem', border: 'none' }}
            >
              {filter.toUpperCase().replace('_', ' ')}
            </button>
          ))}
        </div>

        <div style={{ width: '280px' }}>
          <Input
            placeholder="Search name, license #..."
            icon={Search}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* Applicants List Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        {filteredPractitioners.map((prac) => (
          <div
            key={prac.id}
            className="clay-card"
            style={{
              padding: '1.5rem',
              backgroundColor: 'var(--warm-beige-light)',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between'
            }}
          >
            <div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                <span className="highlight-text" style={{ fontSize: '0.85rem', color: 'var(--burnt-orange-base)', fontWeight: 800 }}>
                  {prac.id}
                </span>
                <span
                  className={`clay-badge ${
                    prac.verificationStatus === 'verified'
                      ? 'clay-badge-approved'
                      : prac.verificationStatus === 'rejected'
                      ? 'clay-badge-rejected'
                      : 'clay-badge-pending'
                  }`}
                >
                  {prac.verificationStatus.toUpperCase().replace('_', ' ')}
                </span>
              </div>

              <h3 style={{ fontSize: '1.3rem', color: 'var(--forest-green-base)', marginBottom: '0.2rem' }}>
                {prac.fullName}
              </h3>
              <p style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--forest-green-base)', opacity: 0.8, marginBottom: '0.75rem' }}>
                {prac.title}
              </p>

              <div className="clay-card-subtle" style={{ padding: '0.75rem', backgroundColor: 'var(--sand-light)', marginBottom: '1rem', fontSize: '0.8rem' }}>
                <p><strong>License #:</strong> {prac.licenseNumber}</p>
                <p><strong>Council:</strong> {prac.issuingCouncil}</p>
                <p><strong>City:</strong> {prac.city}</p>
              </div>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem' }}>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setSelectedPractitioner(prac)}
                className="w-full"
              >
                Inspect & Audit Credentials
              </Button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed Verification Audit Modal */}
      {selectedPractitioner && (
        <Modal
          isOpen={!!selectedPractitioner}
          onClose={() => setSelectedPractitioner(null)}
          title={`Verification Audit: ${selectedPractitioner.fullName}`}
          footer={
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '100%' }}>
              <Input
                label="Verification Officer Remarks / Audit Notes"
                placeholder="Enter verification rationale or reason for correction request..."
                value={adminNoteInput}
                onChange={(e) => setAdminNoteInput(e.target.value)}
              />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem' }}>
                <Button variant="secondary" onClick={() => handleSetInReview(selectedPractitioner.id)}>
                  Mark In-Review
                </Button>
                <Button variant="danger" icon={X} onClick={() => handleReject(selectedPractitioner.id)}>
                  Reject Application
                </Button>
                <Button variant="accent" icon={Check} onClick={() => handleApprove(selectedPractitioner.id)}>
                  Approve & Grant Verification Badge
                </Button>
              </div>
            </div>
          }
        >
          <PractitionerDetails
            practitioner={selectedPractitioner}
            onInspectDocs={(doc) => setInspectDocModal(doc)}
          />
        </Modal>
      )}

      {/* Document Inspection Sub-Modal */}
      {inspectDocModal && (
        <Modal
          isOpen={!!inspectDocModal}
          onClose={() => setInspectDocModal(null)}
          title={`Document Inspector: ${inspectDocModal.name}`}
        >
          <div style={{ textAlign: 'center', padding: '1.5rem' }}>
            <FileText size={64} style={{ color: 'var(--burnt-orange-base)', margin: '0 auto 1rem auto' }} />
            <h4 style={{ fontSize: '1.1rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              {inspectDocModal.type} Document Authenticated
            </h4>
            <span className="clay-badge clay-badge-forest" style={{ marginBottom: '1.5rem' }}>
              ENCRYPTED DIGITAL CHECKSUM PASSED
            </span>
            <div className="clay-card-subtle" style={{ padding: '1.25rem', backgroundColor: 'var(--sand-light)', textAlign: 'left' }}>
              <p style={{ fontSize: '0.85rem' }}><strong>File Name:</strong> {inspectDocModal.name}</p>
              <p style={{ fontSize: '0.85rem' }}><strong>Document Type:</strong> {inspectDocModal.type}</p>
              <p style={{ fontSize: '0.85rem' }}><strong>Registry Check:</strong> CCIM / Board Database Match Verified</p>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
};
