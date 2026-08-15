import React, { useState } from 'react';
import { Mail, Lock, LogIn, UserCheck } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';

export const LoginForm = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('practitioner');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onLoginSuccess) {
      onLoginSuccess({ email, password, role });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Email Address"
        type="email"
        placeholder="e.g. practitioner@ayurveda.org"
        icon={Mail}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••••••"
        icon={Lock}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Input
        label="Account Role"
        type="select"
        icon={UserCheck}
        value={role}
        onChange={(e) => setRole(e.target.value)}
        options={[
          { value: 'practitioner', label: 'Practitioner (Therapist / Healer)' },
          { value: 'admin', label: 'Administrator (Verification Authority)' },
          { value: 'user', label: 'User / Patient' }
        ]}
      />

      <Button type="submit" variant="accent" icon={LogIn} className="mt-4">
        Authenticate Session
      </Button>
    </form>
  );
};
