import { useState, useEffect } from 'react';
import { practitionerService } from '../services/practitionerservice';

export const usePractitioner = () => {
  const [practitioners, setPractitioners] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPractitioners = () => {
    setLoading(true);
    const data = practitionerService.getPractitioners();
    setPractitioners(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchPractitioners();
  }, []);

  const submitApplication = (formData) => {
    setLoading(true);
    const created = practitionerService.submitOnboarding(formData);
    fetchPractitioners();
    setLoading(false);
    return created;
  };

  return {
    practitioners,
    loading,
    refreshPractitioners: fetchPractitioners,
    submitApplication
  };
};
