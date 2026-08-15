// API Configuration for MERN Stack Architecture
export const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

export const ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REGISTER: '/auth/register',
    ME: '/auth/me'
  },
  PRACTITIONER: {
    ONBOARDING: '/practitioners/onboarding',
    VERIFICATION_STATUS: '/practitioners/verification-status',
    UPLOAD_DOCUMENTS: '/practitioners/documents',
    ALL: '/practitioners',
    VERIFY: (id) => `/practitioners/${id}/verify`,
    REJECT: (id) => `/practitioners/${id}/reject`
  }
};
