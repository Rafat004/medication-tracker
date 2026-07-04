import { useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthContext } from '@/context/AuthContext';
import { ElderConnection } from '@/types/family';

export const useCaregiver = () => {
  const { user } = useAuthContext();
  const [elders, setElders] = useState<ElderConnection[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchConnectedElders = useCallback(async () => {
    if (!user) return;
    setLoading(true);

    const { data, error } = await supabase
      .from('caregiver_connections')
      .select(`
        *,
        elder_profile:profiles!elder_id(*)
      `)
      .eq('caregiver_id', user.id)
      .eq('status', 'active');

    if (!error && data) {
      // In a real app, we would calculate current_status and adherence_rate 
      // by fetching recent schedules for each elder.
      // For MVP, we will just use the joined profile and mock the stats.
      const mapped = data.map((conn: any) => ({
        ...conn,
        current_status: 'ok', // Mocked until we aggregate schedule data
        adherence_rate: 100,  // Mocked
        last_active: new Date().toISOString()
      }));
      setElders(mapped as ElderConnection[]);
    }
    setLoading(false);
  }, [user]);

  const connectWithElder = async (elderId: string) => {
    if (!user) throw new Error('Not logged in');
    setLoading(true);

    const { data: elderData, error: elderError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', elderId)
      .eq('role', 'elder')
      .single();

    if (elderError || !elderData) {
      setLoading(false);
      throw new Error('Elder not found. Check the ID and try again.');
    }

    const { error: connectError } = await supabase
      .from('caregiver_connections')
      .insert({
        caregiver_id: user.id,
        elder_id: elderId,
        status: 'active'
      });

    if (connectError) {
      setLoading(false);
      if (connectError.code === '23505') {
        throw new Error('You are already connected to this elder.');
      }
      throw new Error('Failed to connect.');
    }

    await fetchConnectedElders();
    setLoading(false);
  };

  const fetchElderDetails = async (elderId: string) => {
    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);
    const todayEnd = new Date();
    todayEnd.setHours(23, 59, 59, 999);

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', elderId)
      .single();

    if (profileError) throw profileError;

    const { data: schedules, error: schedulesError } = await supabase
      .from('schedules')
      .select(`
        *,
        medication:medications(*)
      `)
      .eq('user_id', elderId)
      .gte('scheduled_time', todayStart.toISOString())
      .lte('scheduled_time', todayEnd.toISOString())
      .order('scheduled_time', { ascending: true });

    if (schedulesError) throw schedulesError;

    return { profile, schedules: schedules || [] };
  };

  return {
    elders,
    loading,
    fetchConnectedElders,
    connectWithElder,
    fetchElderDetails
  };
}
