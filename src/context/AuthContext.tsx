'use client';

import React, {createContext, useContext, useEffect, useMemo, useState} from 'react';
import {useRouter} from 'next/navigation';
import type {AuthPayload, User} from '@/lib/types';
import {api, STORAGE_KEY, normalizeError} from '@/api/client';

type AuthState = {
  user: User | null;
  token: string | null;
  loading: boolean;
};

type AuthContextValue = AuthState & {
  login: (payload: AuthPayload) => Promise<void>;
  register: (payload: AuthPayload) => Promise<void>;
  logout: () => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

function getStoredAuth(): AuthState {
  if (typeof window === 'undefined') return {user: null, token: null, loading: true};
  const stored = localStorage.getItem(STORAGE_KEY);
  if (!stored) return {user: null, token: null, loading: true};

  try {
    const parsed = JSON.parse(stored) as {user: User; token: string};
    return {user: parsed.user, token: parsed.token, loading: true};
  } catch {
    localStorage.removeItem(STORAGE_KEY);
    return {user: null, token: null, loading: true};
  }
}

export function AuthProvider({children}: {children: React.ReactNode}) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const stored = getStoredAuth();
    setUser(stored.user);
    setToken(stored.token);
    setLoading(false);
  }, []);

  const saveSession = (userData: User, authToken: string) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({user: userData, token: authToken}));
    setUser(userData);
    setToken(authToken);
  };

  const login = async (payload: AuthPayload) => {
    try {
      const response = await api.post('/auth/login', payload);
      const result = response.data?.data;
      if (!result || !result.token || !result.user) {
        throw new Error('Respuesta de login inválida');
      }
      saveSession(result.user, result.token);
      router.push('/dashboard');
    } catch (error) {
      throw new Error(normalizeError(error));
    }
  };

  const register = async (payload: AuthPayload) => {
    try {
      const response = await api.post('/auth/register', payload);
      const result = response.data?.data;

      if (!result || !result.id) {
        throw new Error('Respuesta de registro inválida');
      }

      // El endpoint de registro no devuelve token.
      // Si fue creado correctamente, redirigir al login para que el usuario inicie sesión.
      router.push('/login');
    } catch (error) {
      throw new Error(normalizeError(error));
    }
  };

  const logout = () => {
    localStorage.removeItem(STORAGE_KEY);
    setUser(null);
    setToken(null);
    router.push('/login');
  };

  const value = useMemo(
    () => ({user, token, loading, login, register, logout}),
    [user, token, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth debe usarse dentro de AuthProvider');
  }
  return context;
}
