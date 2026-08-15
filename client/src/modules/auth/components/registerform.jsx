import React, { useState } from 'react';
import { User, Mail, Lock, Award, UserPlus } from 'lucide-react';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';

export const RegisterForm = ({ onRegisterSuccess }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('practitioner');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onRegisterSuccess) {
      onRegisterSuccess({ fullName, email, password, role });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <Input
        label="Full Name"
        type="text"
        placeholder="Dr. Aarav Sharma"
        icon={User}
        value={fullName}
        onChange={(e) => setFullName(e.target.value)}
        required
      />

      <Input
        label="Email Address"
        type="email"
        placeholder="aarav.sharma@wellness.org"
        icon={Mail}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <Input
        label="Password"
        type="password"
        placeholder="Create secure password"
        icon={Lock}
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <Input
        label="Select Account Type"
        type="select"
        icon={Award}
        value={role}
        onChange={(e) => setRole(e.target.value)}
        options={[
          { value: 'practitioner', label: 'Therapy Practitioner (Verification Required)' },
          { value: 'user', label: 'Wellness Client / User' }
        ]}
      />

      <Button type="submit" variant="primary" icon={UserPlus} className="mt-4">
        Register Account
      </Button>
    </form>
  );
};
