import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { User } from '../types';

interface AuthContextType {
  user: User | null;
  login: (email: string, pass: string) => Promise<void>;
  register: (name: string, email: string, pass: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user for demo purposes
const MOCK_ADMIN_USER: User = {
    _id: 'admin_user_01',
    name: 'Admin User',
    email: 'admin@example.com'
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Start with a logged-in user for demonstration
  const [user, setUser] = useState<User | null>(MOCK_ADMIN_USER);

  const login = useCallback(async (email: string, pass: string): Promise<void> => {
    console.log('Logging in with:', email, pass);
    // Simulate API call
    return new Promise(resolve => {
        setTimeout(() => {
            setUser(MOCK_ADMIN_USER);
            resolve();
        }, 500);
    });
  }, []);

  const register = useCallback(async (name: string, email: string, pass: string): Promise<void> => {
    console.log('Registering:', name, email, pass);
    // Simulate API call
     return new Promise(resolve => {
        setTimeout(() => {
            setUser({ _id: `user_${Date.now()}`, name, email });
            resolve();
        }, 500);
    });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
  }, []);

  const value = useMemo(() => ({
    user,
    login,
    register,
    logout
  }), [user, login, register, logout]);


  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};