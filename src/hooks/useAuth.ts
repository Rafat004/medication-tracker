import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthContext } from '@/context/AuthContext';

export const useAuth = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { refreshProfile } = useAuthContext();

  const signIn = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      throw error;
    }
    return data;
  };

  const signUp = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.auth.signUp({ email, password });
    setLoading(false);
    if (error) {
      setError(error.message);
      throw error;
    }
    return data;
  };

  const signOut = async () => {
    setLoading(true);
    const { error } = await supabase.auth.signOut();
    setLoading(false);
    if (error) throw error;
  };

  const setRole = async (userId: string, role: 'elder' | 'caregiver', firstName: string, lastName: string) => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase
      .from('profiles')
      .upsert({ id: userId, role, first_name: firstName, last_name: lastName });
    
    if (error) {
      setError(error.message);
      setLoading(false);
      throw error;
    }
    
    await refreshProfile();
    setLoading(false);
    return data;
  };

  return { signIn, signUp, signOut, setRole, loading, error };
};
