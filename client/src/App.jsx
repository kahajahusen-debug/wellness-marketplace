import React, { useState } from 'react';
import { AuthProvider } from './contexts/authcontext';
import { DashboardLayout } from './components/layout/dashboardlayout';
import { PractitionerOnboardingPage } from './modules/practitioner/pages/practitioneronboarding';
import { PractitionerVerificationPage } from './modules/practitioner/pages/practitionerverification';
import { PractitionerProfilePage } from './modules/practitioner/pages/practitionerprofile';

export function AppContent() {
  const [activeTab, setActiveTab] = useState('onboarding'); // 'onboarding' | 'verification' | 'marketplace'

  return (
    <DashboardLayout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === 'onboarding' && <PractitionerOnboardingPage />}
      {activeTab === 'verification' && <PractitionerVerificationPage />}
      {activeTab === 'marketplace' && <PractitionerProfilePage />}
    </DashboardLayout>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
