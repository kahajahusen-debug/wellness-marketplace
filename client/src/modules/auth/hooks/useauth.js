import { useState } from 'react';
import { useAuthContext } from '../../../contexts/authcontext';
import { authService } from '../services/authservice';

export const useAuth = () => {
  const { login: contextLogin, logout: contextLogout, user, currentRole, isAuthenticated } = useAuthContext();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loginUser = async (email, password, role) => {
    setLoading(true);
    setError(null);
    try {
      const res = await authService.login(email, password, role);
      contextLogin(email, password, role);
      setLoading(false);
      return res;
    } catch (err) {
      setError(err.message || 'Login failed');
      setLoading(false);
      throw err;
    }
  };

  return {
    user,
    currentRole,
    isAuthenticated,
    loading,
    error,
    loginUser,
    logout: contextLogout
  };
};
