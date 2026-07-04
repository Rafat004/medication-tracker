import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useAuthContext } from '@/context/AuthContext';
import { ScheduleCard } from '@/components/medications/ScheduleCard';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { useMedications } from '@/hooks/useMedications';

export default function ElderDashboard() {
  const { profile } = useAuthContext();
  const { todaySchedules, fetchTodaySchedules, updateScheduleStatus, loading } = useMedications();
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchTodaySchedules();
  }, [fetchTodaySchedules]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchTodaySchedules();
    setRefreshing(false);
  };

  const dueNow = todaySchedules.filter(s => s.status === 'pending' && new Date(s.scheduled_time) <= new Date());
  const upcoming = todaySchedules.filter(s => s.status === 'pending' && new Date(s.scheduled_time) > new Date());
  const completed = todaySchedules.filter(s => s.status === 'taken' || s.status === 'missed' || s.status === 'snoozed');

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <View style={styles.header}>
        <Text style={styles.greeting}>Hello, {profile?.first_name || 'User'}</Text>
        <Text style={styles.dateText}>
          {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Due Now</Text>
        {dueNow.length === 0 ? (
          <Text style={styles.emptyText}>No medications due right now.</Text>
        ) : (
          dueNow.map(schedule => (
            <ScheduleCard 
              key={schedule.id} 
              schedule={schedule} 
              onTake={(id) => updateScheduleStatus(id, 'taken')}
              onSnooze={(id) => updateScheduleStatus(id, 'snoozed')}
            />
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Today</Text>
        {upcoming.length === 0 ? (
          <Text style={styles.emptyText}>No more medications today.</Text>
        ) : (
          upcoming.map(schedule => (
            <ScheduleCard 
              key={schedule.id} 
              schedule={schedule} 
            />
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Completed</Text>
        {completed.length === 0 ? (
          <Text style={styles.emptyText}>No medications taken yet.</Text>
        ) : (
          completed.map(schedule => (
            <ScheduleCard 
              key={schedule.id} 
              schedule={schedule} 
            />
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: Colors.light.background,
    padding: Layout.spacing.lg,
  },
  header: {
    marginBottom: Layout.spacing.xl,
  },
  greeting: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  dateText: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    marginTop: Layout.spacing.xs,
  },
  section: {
    marginBottom: Layout.spacing.xl,
  },
  sectionTitle: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
    marginBottom: Layout.spacing.md,
  },
  emptyText: {
    color: Colors.light.textMuted,
    fontStyle: 'italic',
  },
});
