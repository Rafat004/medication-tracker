import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, RefreshControl, ActivityIndicator } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useCaregiver } from '@/hooks/useCaregiver';
import { ScheduleCard } from '@/components/medications/ScheduleCard';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { Schedule } from '@/types/medication';

export default function ElderDeepDiveDashboard() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { fetchElderDetails } = useCaregiver();
  
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [profile, setProfile] = useState<any>(null);
  const [schedules, setSchedules] = useState<Schedule[]>([]);

  const loadData = async () => {
    if (!id) return;
    try {
      const data = await fetchElderDetails(id);
      setProfile(data.profile);
      setSchedules(data.schedules);
    } catch (err) {
      console.error('Failed to load elder details', err);
    }
  };

  useEffect(() => {
    loadData().then(() => setLoading(false));
  }, [id]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
    setRefreshing(false);
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  if (!profile) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>Elder not found or access denied.</Text>
      </View>
    );
  }

  const dueNow = schedules.filter(s => s.status === 'pending' && new Date(s.scheduled_time) <= new Date());
  const upcoming = schedules.filter(s => s.status === 'pending' && new Date(s.scheduled_time) > new Date());
  const completed = schedules.filter(s => s.status === 'taken' || s.status === 'missed' || s.status === 'snoozed');

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{profile.first_name} {profile.last_name}</Text>
        <Text style={styles.subtitle}>
          {new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Due Now</Text>
        {dueNow.length === 0 ? (
          <Text style={styles.emptyText}>No medications due right now.</Text>
        ) : (
          dueNow.map(schedule => (
            <ScheduleCard key={schedule.id} schedule={schedule} />
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Upcoming Today</Text>
        {upcoming.length === 0 ? (
          <Text style={styles.emptyText}>No upcoming medications.</Text>
        ) : (
          upcoming.map(schedule => (
            <ScheduleCard key={schedule.id} schedule={schedule} />
          ))
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Completed</Text>
        {completed.length === 0 ? (
          <Text style={styles.emptyText}>No medications taken yet.</Text>
        ) : (
          completed.map(schedule => (
            <ScheduleCard key={schedule.id} schedule={schedule} />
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
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
  },
  header: {
    marginBottom: Layout.spacing.xl,
  },
  title: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  subtitle: {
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
    color: Colors.light.text,
    marginBottom: Layout.spacing.md,
  },
  emptyText: {
    color: Colors.light.textMuted,
    fontStyle: 'italic',
  },
  errorText: {
    color: Colors.light.danger,
    fontSize: Typography.sizes.md,
  }
});
