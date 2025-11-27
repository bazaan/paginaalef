import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, AuthError } from '@supabase/supabase-js';
import { supabase } from '../services/supabase';
import toast from 'react-hot-toast';

interface AuthContextType {
  user: User | null;
  loading: {
    signIn: boolean;
    signUp: boolean;
    signOut: boolean;
  };
  error: string | null;
  signIn: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signUp: (email: string, password: string) => Promise<{ error: AuthError | null }>;
  signOut: () => Promise<void>;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState({
    signIn: false,
    signUp: false,
    signOut: false,
  });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Verificar sesión actual
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (session) {
        setUser(session.user);
      } else {
        setUser(null);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const signIn = async (email: string, password: string) => {
    setLoading(prev => ({ ...prev, signIn: true }));
    setError(null);
    
    try {
      const { error } = await supabase.auth.signInWithPassword({ email, password });
      if (error) {
        setError(error.message);
        toast.error(error.message);
      }
      return { error };
    } catch (err) {
      const error = err as AuthError;
      setError(error.message);
      toast.error(error.message);
      return { error };
    } finally {
      setLoading(prev => ({ ...prev, signIn: false }));
    }
  };

  const signUp = async (email: string, password: string) => {
    setLoading(prev => ({ ...prev, signUp: true }));
    setError(null);
    
    try {
      const { error } = await supabase.auth.signUp({ email, password });
      if (error) {
        setError(error.message);
        toast.error(error.message);
      } else {
        toast.success('Revisa tu correo para confirmar tu cuenta');
      }
      return { error };
    } catch (err) {
      const error = err as AuthError;
      setError(error.message);
      toast.error(error.message);
      return { error };
    } finally {
      setLoading(prev => ({ ...prev, signUp: false }));
    }
  };

  const signOut = async () => {
    setLoading(prev => ({ ...prev, signOut: true }));
    try {
      await supabase.auth.signOut();
      toast.success('Sesión cerrada correctamente');
    } catch (error) {
      toast.error('Error al cerrar sesión');
    } finally {
      setLoading(prev => ({ ...prev, signOut: false }));
    }
  };

  const clearError = () => setError(null);

  const value = {
    user,
    loading,
    error,
    signIn,
    signUp,
    signOut,
    clearError,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth debe ser usado dentro de un AuthProvider');
  }
  return context;
}; 