import { useAuthContext } from '../contexts/authcontext';

export const useRole = () => {
  const { currentRole, switchRole, user } = useAuthContext();

  return {
    role: currentRole,
    user,
    isUser: currentRole === 'user',
    isPractitioner: currentRole === 'practitioner',
    isAdmin: currentRole === 'admin',
    switchRole
  };
};
