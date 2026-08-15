import { useState } from 'react';
import { practitionerService } from '../services/practitionerservice';

export const useVerification = () => {
  const [processingId, setProcessingId] = useState(null);

  const approvePractitioner = (id, notes) => {
    setProcessingId(id);
    const updated = practitionerService.updateVerificationStatus(id, 'verified', notes);
    setProcessingId(null);
    return updated;
  };

  const rejectPractitioner = (id, notes) => {
    setProcessingId(id);
    const updated = practitionerService.updateVerificationStatus(id, 'rejected', notes);
    setProcessingId(null);
    return updated;
  };

  const setInReview = (id, notes) => {
    setProcessingId(id);
    const updated = practitionerService.updateVerificationStatus(id, 'in_review', notes);
    setProcessingId(null);
    return updated;
  };

  return {
    processingId,
    approvePractitioner,
    rejectPractitioner,
    setInReview
  };
};
