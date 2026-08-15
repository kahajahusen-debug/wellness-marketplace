// Mock Practitioner Verification Service with LocalStorage persistence

const INITIAL_PRACTITIONERS = [
  {
    id: 'PRAC-2026-001',
    fullName: 'Dr. Aarav Sharma',
    title: 'Senior Ayurvedic Physician',
    email: 'aarav.sharma@ayurveda.org',
    phone: '+91 98765 43210',
    specializations: ['Ayurveda & Panchakarma', 'Marma Therapy', 'Naturopathy'],
    experienceYears: 12,
    licenseNumber: 'AYU-MH-2014-8849',
    issuingCouncil: 'Central Council of Indian Medicine (CCIM)',
    clinicName: 'Aura Life Holistic Healing Centre',
    city: 'Mumbai, MH',
    consultationFee: '₹1,500',
    bio: 'Dedicated Ayurvedic practitioner with 12+ years of clinical expertise in root-cause healing, constitutional assessment (Prakriti), and natural rejuvenation therapies.',
    verificationStatus: 'verified', // 'pending' | 'in_review' | 'verified' | 'rejected'
    submittedAt: '2026-08-10',
    verifiedAt: '2026-08-12',
    adminNotes: 'All clinical license numbers verified with CCIM registry. Degree certificates authenticated.',
    documents: [
      { name: 'Ayurveda_BAMS_Degree.pdf', status: 'verified', type: 'Medical Degree' },
      { name: 'CCIM_Registration_License.pdf', status: 'verified', type: 'Clinical License' },
      { name: 'National_ID_Aadhaar.pdf', status: 'verified', type: 'Government ID' }
    ]
  },
  {
    id: 'PRAC-2026-002',
    fullName: 'Ananya Roy',
    title: 'Certified Yoga & Meditation Master',
    email: 'ananya.roy@yogaflow.com',
    phone: '+91 91234 56789',
    specializations: ['Yoga & Meditation', 'Pranayama', 'Sound Healing'],
    experienceYears: 7,
    licenseNumber: 'YOGA-INT-500-7712',
    issuingCouncil: 'International Yoga Alliance (RYT-500)',
    clinicName: 'Prana Wellness Sanctuary',
    city: 'Bengaluru, KA',
    consultationFee: '₹1,200',
    bio: 'Specialist in therapeutic yoga flow, stress resilience through breathwork, and Tibetan singing bowl sound vibration sessions.',
    verificationStatus: 'in_review',
    submittedAt: '2026-08-14',
    verifiedAt: null,
    adminNotes: 'Under review by Verification Officer. Awaiting confirmation on RYT-500 license registry.',
    documents: [
      { name: 'Yoga_Alliance_RYT500.pdf', status: 'pending', type: 'Certification' },
      { name: 'Govt_Identity_Passport.pdf', status: 'verified', type: 'Government ID' }
    ]
  },
  {
    id: 'PRAC-2026-003',
    fullName: 'Dr. Kabir Varma',
    title: 'Acupuncture & Traditional Chinese Medicine',
    email: 'dr.kabir@acumedicine.org',
    phone: '+91 99887 76655',
    specializations: ['Acupuncture', 'Cupping Therapy', 'Herbalogy'],
    experienceYears: 9,
    licenseNumber: 'ACU-IND-2017-3042',
    issuingCouncil: 'Acupuncture Association of India',
    clinicName: 'Zenith Meridian Clinic',
    city: 'New Delhi, DL',
    consultationFee: '₹1,800',
    bio: 'Specializing in pain management, meridian balancing, and integrative acupuncture for chronic musculoskeletal conditions.',
    verificationStatus: 'pending',
    submittedAt: '2026-08-15',
    verifiedAt: null,
    adminNotes: 'Newly submitted application. Awaiting document inspection.',
    documents: [
      { name: 'Diploma_Acupuncture_Therapy.pdf', status: 'pending', type: 'Diploma' },
      { name: 'State_Council_License.pdf', status: 'pending', type: 'Clinical License' }
    ]
  }
];

export const practitionerService = {
  getPractitioners() {
    const data = localStorage.getItem('practitioners_list');
    if (!data) {
      localStorage.setItem('practitioners_list', JSON.stringify(INITIAL_PRACTITIONERS));
      return INITIAL_PRACTITIONERS;
    }
    return JSON.parse(data);
  },

  savePractitioners(list) {
    localStorage.setItem('practitioners_list', JSON.stringify(list));
  },

  submitOnboarding(formData) {
    const list = this.getPractitioners();
    const newPractitioner = {
      id: `PRAC-2026-${Math.floor(100 + Math.random() * 900)}`,
      fullName: formData.fullName || 'Practitioner Applicant',
      title: formData.title || 'Holistic Therapist',
      email: formData.email || 'applicant@wellness.org',
      phone: formData.phone || '+91 90000 00000',
      specializations: formData.specializations || ['Ayurveda'],
      experienceYears: Number(formData.experienceYears) || 3,
      licenseNumber: formData.licenseNumber || 'LIC-PENDING-0000',
      issuingCouncil: formData.issuingCouncil || 'State Therapy Board',
      clinicName: formData.clinicName || 'Private Practice',
      city: formData.city || 'Mumbai, MH',
      consultationFee: formData.consultationFee ? `₹${formData.consultationFee}` : '₹1,000',
      bio: formData.bio || 'Therapy practitioner specializing in natural healing modalities.',
      verificationStatus: 'pending',
      submittedAt: new Date().toISOString().split('T')[0],
      verifiedAt: null,
      adminNotes: 'Application submitted for official credentials review.',
      documents: [
        { name: 'Professional_License.pdf', status: 'pending', type: 'Clinical License' },
        { name: 'Government_ID.pdf', status: 'pending', type: 'Government ID' }
      ]
    };

    const updated = [newPractitioner, ...list];
    this.savePractitioners(updated);
    return newPractitioner;
  },

  updateVerificationStatus(id, newStatus, notes) {
    const list = this.getPractitioners();
    const updated = list.map((p) => {
      if (p.id === id) {
        return {
          ...p,
          verificationStatus: newStatus,
          adminNotes: notes || p.adminNotes,
          verifiedAt: newStatus === 'verified' ? new Date().toISOString().split('T')[0] : p.verifiedAt
        };
      }
      return p;
    });
    this.savePractitioners(updated);
    return updated;
  }
};
