import { useState, useEffect, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import { useAuthContext } from '@/context/AuthContext';
import { Medication, Schedule, ScheduleStatus } from '@/types/medication';
import { NotificationService } from '@/services/notifications';

export const useMedications = () => {
  const { user } = useAuthContext();
  const [medications, setMedications] = useState<Medication[]>([]);
  const [todaySchedules, setTodaySchedules] = useState<Schedule[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchMedications = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    const { data, error } = await supabase
      .from('medications')
      .select('*')
      .eq('user_id', user.id)
      .eq('is_active', true)
      .order('created_at', { ascending: false });

    if (!error && data) {
      setMedications(data as Medication[]);
    }
    setLoading(false);
  }, [user]);

  const fetchTodaySchedules = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    
    // Get start and end of today in local time
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    const { data, error } = await supabase
      .from('schedules')
      .select(`
        *,
        medication:medications(*)
      `)
      .eq('user_id', user.id)
      .gte('scheduled_time', startOfDay.toISOString())
      .lte('scheduled_time', endOfDay.toISOString())
      .order('scheduled_time', { ascending: true });

    if (!error && data) {
      setTodaySchedules(data as Schedule[]);
    }
    setLoading(false);
  }, [user]);

  const addMedication = async (
    name: string, 
    dosage: string, 
    frequency: string, 
    instructions: string,
    times: string[] // HH:mm format
  ) => {
    if (!user) return;
    setLoading(true);

    // 1. Insert Medication
    const { data: medData, error: medError } = await supabase
      .from('medications')
      .insert({
        user_id: user.id,
        name,
        dosage,
        frequency,
        instructions,
        is_active: true
      })
      .select()
      .single();

    if (medError || !medData) {
      setLoading(false);
      throw medError;
    }

    // 2. Generate Schedules for next 7 days
    const schedulesToInsert = [];
    const today = new Date();

    for (let day = 0; day < 7; day++) {
      for (const time of times) {
        const [hours, minutes] = time.split(':').map(Number);
        const scheduledTime = new Date(today);
        scheduledTime.setDate(today.getDate() + day);
        scheduledTime.setHours(hours, minutes, 0, 0);

        schedulesToInsert.push({
          medication_id: medData.id,
          user_id: user.id,
          scheduled_time: scheduledTime.toISOString(),
          status: 'pending'
        });
      }
    }

    const { error: schedError } = await supabase
      .from('schedules')
      .insert(schedulesToInsert);

    if (schedError) {
      console.error('Error creating schedules:', schedError);
    } else {
      // Schedule local push notifications for the next 7 days
      for (const schedule of schedulesToInsert) {
        const schedTime = new Date(schedule.scheduled_time);
        if (schedTime.getTime() > Date.now()) {
          NotificationService.scheduleMedicationReminder(
            `Time for ${name}`,
            `Please take your ${dosage} of ${name}.`,
            schedTime,
            { medicationId: medData.id }
          );
        }
      }
    }

    await fetchMedications();
    await fetchTodaySchedules();
    setLoading(false);
  };

  const updateScheduleStatus = async (scheduleId: string, status: ScheduleStatus) => {
    setLoading(true);
    const updates: any = { status };
    if (status === 'taken') {
      updates.taken_at = new Date().toISOString();
    }

    const { error } = await supabase
      .from('schedules')
      .update(updates)
      .eq('id', scheduleId);

    if (!error) {
      // Optimistic update
      setTodaySchedules(prev => prev.map(s => 
        s.id === scheduleId ? { ...s, ...updates } : s
      ));
    }
    setLoading(false);
  };

  const fetchAdherenceHistory = useCallback(async (elderId?: string) => {
    const targetUserId = elderId || user?.id;
    if (!targetUserId) return [];
    
    setLoading(true);
    
    // Get date 7 days ago
    const pastDate = new Date();
    pastDate.setDate(pastDate.getDate() - 6); // 7 days inclusive
    pastDate.setHours(0, 0, 0, 0);
    
    const now = new Date();

    const { data, error } = await supabase
      .from('schedules')
      .select('scheduled_time, status')
      .eq('user_id', targetUserId)
      .gte('scheduled_time', pastDate.toISOString())
      .lte('scheduled_time', now.toISOString()); // only count up to right now
      
    if (error || !data) {
      console.error('Error fetching adherence history:', error);
      setLoading(false);
      return [];
    }

    // Group by day string (e.g. "Mon", "Tue")
    const daysMap: Record<string, { total: number, taken: number }> = {};
    
    // Initialize the last 7 days to 0
    for(let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      const dayName = d.toLocaleDateString(undefined, { weekday: 'short' });
      daysMap[dayName] = { total: 0, taken: 0 };
    }

    data.forEach((s: any) => {
      const d = new Date(s.scheduled_time);
      const dayName = d.toLocaleDateString(undefined, { weekday: 'short' });
      if (daysMap[dayName]) {
        daysMap[dayName].total += 1;
        if (s.status === 'taken') {
          daysMap[dayName].taken += 1;
        }
      }
    });

    const labels = Object.keys(daysMap);
    const percentages = labels.map(day => {
      const { total, taken } = daysMap[day];
      return total === 0 ? 0 : Math.round((taken / total) * 100);
    });

    setLoading(false);
    return { labels, datasets: [{ data: percentages }] };
  }, [user]);

  return {
    medications,
    todaySchedules,
    loading,
    fetchMedications,
    fetchTodaySchedules,
    addMedication,
    updateScheduleStatus,
    fetchAdherenceHistory
  };
};
