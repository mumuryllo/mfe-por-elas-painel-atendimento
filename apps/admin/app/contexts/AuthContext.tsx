'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { AuthResponse } from 'shared-ui';
import { STORAGE_KEYS } from '../services/api';

interface AuthContextData {
  user: AuthResponse | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  setSession: (data: AuthResponse) => void;
  clearSession: () => void;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<AuthResponse | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const loadStoredSession = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEYS.USER_DATA);
      if (stored) {
        setUser(JSON.parse(stored));
      } else {
        setUser(null);
      }
    } catch {
      localStorage.removeItem(STORAGE_KEYS.USER_DATA);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    loadStoredSession();
    window.addEventListener('auth-token-refreshed', loadStoredSession);
    return () => window.removeEventListener('auth-token-refreshed', loadStoredSession);
  }, [loadStoredSession]);

  const setSession = useCallback((data: AuthResponse) => {
    localStorage.setItem(STORAGE_KEYS.USER_DATA, JSON.stringify(data));
    setUser(data);
  }, []);

  const clearSession = useCallback(() => {
    localStorage.removeItem(STORAGE_KEYS.USER_DATA);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user?.accessToken,
        isLoading,
        setSession,
        clearSession,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);