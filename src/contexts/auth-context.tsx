
"use client";

import React, { createContext, useState, useEffect, ReactNode } from 'react';
import { getUserForRole, type User } from '@/services/auth';

type Role = 'admin' | 'business' | 'principal' | 'processor';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (role: Role) => void;
  logout: () => void;
  signup: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  user: null,
  isAuthenticated: false,
  login: () => {},
  logout: () => {},
  signup: () => {},
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    // This effect tries to load the user from localStorage on initial render.
    // In a real app, you might verify a token with your backend here.
    const storedUser = localStorage.getItem('stacia-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (role: Role) => {
    const userData = getUserForRole(role);
    setUser(userData);
    localStorage.setItem('stacia-user', JSON.stringify(userData));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('stacia-user');
  };

  const signup = () => {
    // For this simulation, signup doesn't create a user,
    // it just sets a flag that an onboarding flow is in progress.
    // The role will be set in the onboarding screen.
    localStorage.setItem('stacia-onboarding', 'true');
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};
