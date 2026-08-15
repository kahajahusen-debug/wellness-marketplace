import React, { useState } from 'react';
import { User, Mail, Phone, MapPin, Building, Award, BookOpen, DollarSign, ArrowRight, ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { FormField } from '../../../components/forms/formfield';
import { SpecializationSelector } from './specializationselector';
import { DocumentUpload } from './documentupload';

export const PractitionerForm = ({ onSubmitSuccess }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    title: '',
    email: '',
    phone: '',
    clinicName: '',
    city: '',
    licenseNumber: '',
    issuingCouncil: '',
    experienceYears: '5',
    consultationFee: '1200',
    bio: '',
    specializations: ['Ayurveda & Panchakarma']
  });

  const [documents, setDocuments] = useState({
    license: null,
    degree: null,
    identity: null
  });

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleDocumentChange = (type, file) => {
    setDocuments((prev) => ({ ...prev, [type]: file }));
  };

  const handleNextStep = (e) => {
    e.preventDefault();
    setStep((prev) => Math.min(prev + 1, 4));
  };

  const handlePrevStep = () => {
    setStep((prev) => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSubmitSuccess) {
      onSubmitSuccess({ ...formData, documents });
    }
  };

  return (
    <div className="clay-card" style={{ padding: '2.25rem', backgroundColor: 'var(--warm-beige-light)' }}>
      {/* Wizard Progress Header */}
      <div style={{ marginBottom: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
          <span className="highlight-text" style={{ fontSize: '0.85rem', color: 'var(--burnt-orange-base)', fontWeight: 800 }}>
            ONBOARDING STEP {step} OF 4
          </span>
          <span className="highlight-text" style={{ fontSize: '0.85rem', color: 'var(--forest-green-base)', fontWeight: 700 }}>
            {step === 1 && 'Personal & Practice Profile'}
            {step === 2 && 'Clinical Credentials & Specializations'}
            {step === 3 && 'Document & License Verification'}
            {step === 4 && 'Review & Final Submission'}
          </span>
        </div>

        {/* Progress Bar Container */}
        <div
          className="clay-card-subtle"
          style={{
            height: '10px',
            backgroundColor: 'var(--sand-base)',
            padding: 0,
            overflow: 'hidden'
          }}
        >
          <div
            style={{
              height: '100%',
              width: `${(step / 4) * 100}%`,
              backgroundColor: 'var(--burnt-orange-base)',
              transition: 'width 0.3s ease'
            }}
          />
        </div>
      </div>

      {/* Form Content Steps */}
      <form onSubmit={step === 4 ? handleSubmit : handleNextStep}>
        {step === 1 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              Step 1: Practitioner Personal & Practice Details
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <Input
                label="Full Professional Name"
                placeholder="e.g. Dr. Aarav Sharma"
                icon={User}
                value={formData.fullName}
                onChange={(e) => handleInputChange('fullName', e.target.value)}
                required
              />

              <Input
                label="Professional Title / Qualification"
                placeholder="e.g. Senior Ayurvedic Physician"
                icon={Award}
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <Input
                label="Email Address"
                type="email"
                placeholder="aarav.sharma@wellness.org"
                icon={Mail}
                value={formData.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                required
              />

              <Input
                label="Contact Mobile Number"
                type="tel"
                placeholder="+91 98765 43210"
                icon={Phone}
                value={formData.phone}
                onChange={(e) => handleInputChange('phone', e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <Input
                label="Clinic / Sanctuary Name"
                placeholder="Aura Life Healing Centre"
                icon={Building}
                value={formData.clinicName}
                onChange={(e) => handleInputChange('clinicName', e.target.value)}
                required
              />

              <Input
                label="Practice City & State"
                placeholder="Mumbai, Maharashtra"
                icon={MapPin}
                value={formData.city}
                onChange={(e) => handleInputChange('city', e.target.value)}
                required
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              Step 2: Medical Council & Specialization Credentials
            </h3>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <Input
                label="Registration / License Number"
                placeholder="e.g. AYU-MH-2014-8849"
                icon={Award}
                value={formData.licenseNumber}
                onChange={(e) => handleInputChange('licenseNumber', e.target.value)}
                required
              />

              <Input
                label="Issuing Council / Board"
                placeholder="e.g. Central Council of Indian Medicine"
                icon={BookOpen}
                value={formData.issuingCouncil}
                onChange={(e) => handleInputChange('issuingCouncil', e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem' }}>
              <Input
                label="Years of Clinical Experience"
                type="number"
                placeholder="10"
                value={formData.experienceYears}
                onChange={(e) => handleInputChange('experienceYears', e.target.value)}
                required
              />

              <Input
                label="Consultation Fee per Session (₹ INR)"
                type="number"
                placeholder="1500"
                icon={DollarSign}
                value={formData.consultationFee}
                onChange={(e) => handleInputChange('consultationFee', e.target.value)}
                required
              />
            </div>

            <SpecializationSelector
              selected={formData.specializations}
              onChange={(specs) => handleInputChange('specializations', specs)}
            />

            <Input
              label="Professional Bio & Clinical Approach"
              rows={3}
              placeholder="Describe your holistic healing philosophy, client assessment methodology, and treatment focus..."
              value={formData.bio}
              onChange={(e) => handleInputChange('bio', e.target.value)}
              required
            />
          </div>
        )}

        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              Step 3: Verification Document Submission
            </h3>

            <DocumentUpload documents={documents} onDocumentChange={handleDocumentChange} />
          </div>
        )}

        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <h3 style={{ fontSize: '1.25rem', color: 'var(--forest-green-base)', marginBottom: '0.5rem' }}>
              Step 4: Review Onboarding Summary & Terms
            </h3>

            <div className="clay-card-subtle" style={{ padding: '1.5rem', backgroundColor: 'var(--sand-light)' }}>
              <h4 style={{ fontSize: '1.1rem', color: 'var(--burnt-orange-base)', marginBottom: '1rem' }}>
                Summary of Submission
              </h4>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', fontSize: '0.9rem' }}>
                <div>
                  <span style={{ opacity: 0.7 }}>Name:</span> <strong>{formData.fullName || 'Dr. Practitioner'}</strong>
                </div>
                <div>
                  <span style={{ opacity: 0.7 }}>Title:</span> <strong>{formData.title || 'Therapist'}</strong>
                </div>
                <div>
                  <span style={{ opacity: 0.7 }}>License #:</span> <strong>{formData.licenseNumber || 'PENDING'}</strong>
                </div>
                <div>
                  <span style={{ opacity: 0.7 }}>Council:</span> <strong>{formData.issuingCouncil || 'Medical Board'}</strong>
                </div>
                <div>
                  <span style={{ opacity: 0.7 }}>Fee:</span> <strong>₹{formData.consultationFee} / session</strong>
                </div>
                <div>
                  <span style={{ opacity: 0.7 }}>Clinic:</span> <strong>{formData.clinicName}, {formData.city}</strong>
                </div>
              </div>
            </div>

            <div className="clay-card-subtle" style={{ padding: '1rem 1.25rem', backgroundColor: 'var(--warm-beige-base)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <ShieldCheck size={24} style={{ color: 'var(--forest-green-base)' }} />
              <p style={{ fontSize: '0.85rem', color: 'var(--forest-green-base)' }}>
                By submitting this application, you declare that all provided clinical licenses and certificates are authentic and subject to official audit by board verification officers.
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '2rem' }}>
          {step > 1 ? (
            <Button variant="secondary" icon={ArrowLeft} onClick={handlePrevStep}>
              Back
            </Button>
          ) : (
            <div />
          )}

          {step < 4 ? (
            <Button type="submit" variant="accent" icon={ArrowRight}>
              Continue to Step {step + 1}
            </Button>
          ) : (
            <Button type="submit" variant="primary" icon={CheckCircle2}>
              Submit Application for Verification
            </Button>
          )}
        </div>
      </form>
    </div>
  );
};
