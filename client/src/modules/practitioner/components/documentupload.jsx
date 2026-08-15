import React from 'react';
import { FileUpload } from '../../../components/ui/fileupload';
import { FileCheck, ShieldAlert } from 'lucide-react';

export const DocumentUpload = ({ documents = {}, onDocumentChange }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div
        className="clay-card-subtle"
        style={{
          padding: '1rem 1.25rem',
          backgroundColor: 'var(--warm-beige-light)',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}
      >
        <ShieldAlert size={24} style={{ color: 'var(--burnt-orange-base)', flexShrink: 0 }} />
        <p style={{ fontSize: '0.85rem', color: 'var(--forest-green-base)' }}>
          Mandatory Verification Criteria: All uploaded credentials are encrypted and verified against registered clinical councils before granting practitioner approval.
        </p>
      </div>

      <FileUpload
        label="1. Clinical Practice License or Board Registration"
        description="Official registration certificate issued by CCIM, State Medical Council, or accredited therapy board."
        required
        existingFile={documents.license}
        onFileSelect={(file) => onDocumentChange('license', file)}
      />

      <FileUpload
        label="2. Higher Educational Qualification Degree / Diploma"
        description="Bachelor's, Master's, or Post-Graduate Diploma in Therapy / Medicine."
        required
        existingFile={documents.degree}
        onFileSelect={(file) => onDocumentChange('degree', file)}
      />

      <FileUpload
        label="3. Government Issued Identity Proof (Aadhaar / Passport / Voter ID)"
        description="Clear scanned copy of official photo identification."
        required
        existingFile={documents.identity}
        onFileSelect={(file) => onDocumentChange('identity', file)}
      />
    </div>
  );
};
