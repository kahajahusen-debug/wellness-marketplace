import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const MOCK_USERS = {
  user: {
    id: 'usr_101',
    name: 'Sarah Jenkins',
    email: 'sarah.j@wellness.com',
    role: 'user',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  practitioner: {
    id: 'prac_202',
    name: 'Dr. Aarav Sharma',
    email: 'aarav.sharma@ayurveda.org',
    role: 'practitioner',
    specialization: 'Ayurveda & Holistic Therapy',
    verificationStatus: 'pending', // 'pending' | 'in_review' | 'verified' | 'rejected'
    avatar: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=150&auto=format&fit=crop&q=80'
  },
  admin: {
    id: 'adm_909',
    name: 'Marcus Vance',
    email: 'admin.verify@wellness.org',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  }
};

export const AuthProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(() => {
    return localStorage.getItem('active_role') || 'practitioner';
  });

  const [user, setUser] = useState(MOCK_USERS[currentRole]);
  const [isAuthenticated, setIsAuthenticated] = useState(true);

  useEffect(() => {
    localStorage.setItem('active_role', currentRole);
    setUser(MOCK_USERS[currentRole]);
  }, [currentRole]);

  const switchRole = (role) => {
    if (MOCK_USERS[role]) {
      setCurrentRole(role);
    }
  };

  const login = (email, password, role = 'user') => {
    const selectedUser = MOCK_USERS[role] || {
      id: `usr_${Date.now()}`,
      name: email.split('@')[0],
      email,
      role
    };
    setUser(selectedUser);
    setCurrentRole(role);
    setIsAuthenticated(true);
    return selectedUser;
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        currentRole,
        isAuthenticated,
        switchRole,
        login,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
