import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthContext } from '@/context/AuthContext';

export interface SideEffect {
  id: string;
  user_id: string;
  medication_id?: string;
  symptom: string;
  severity: 'mild' | 'moderate' | 'severe';
  notes?: string;
  reported_at: string;
  medication?: { name: string };
}

export const useSideEffects = () => {
  const { user } = useAuthContext();
  const [sideEffects, setSideEffects] = useState<SideEffect[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchSideEffects = useCallback(async (elderId?: string) => {
    // If no explicit elderId is passed, use the logged-in user (for Elder UI)
    // If an elderId IS passed, use that (for Caregiver UI)
    const targetUserId = elderId || user?.id;
    if (!targetUserId) return;
    
    setLoading(true);
    const { data, error } = await supabase
      .from('side_effects')
      .select(`
        *,
        medication:medications(name)
      `)
      .eq('user_id', targetUserId)
      .order('reported_at', { ascending: false });

    if (!error && data) {
      setSideEffects(data as SideEffect[]);
    } else if (error) {
      console.error('Error fetching side effects:', error);
    }
    setLoading(false);
  }, [user]);

  const reportSideEffect = async (
    symptom: string,
    severity: 'mild' | 'moderate' | 'severe',
    notes: string,
    medicationId?: string
  ) => {
    if (!user) throw new Error('Not logged in');
    setLoading(true);

    const { error } = await supabase
      .from('side_effects')
      .insert({
        user_id: user.id,
        symptom,
        severity,
        notes: notes || null,
        medication_id: medicationId || null,
      });

    if (error) {
      setLoading(false);
      throw error;
    }

    await fetchSideEffects();
    setLoading(false);
  };

  return {
    sideEffects,
    loading,
    fetchSideEffects,
    reportSideEffect,
  };
};
