import React, { useEffect, useState } from 'react';
import { ScrollView, StyleSheet, RefreshControl, Text, Alert } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { useMedications } from '@/hooks/useMedications';
import { AdherenceChart } from '@/components/medications/AdherenceChart';
import { Button } from '@/components/ui/Button';
import { Colors } from '@/constants/colors';
import { Layout } from '@/constants/layout';
import { Typography } from '@/constants/typography';
import { generateAndShareDoctorReport } from '@/utils/exportReport';
import { supabase } from '@/lib/supabase';

export default function CaregiverAdherenceScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { fetchAdherenceHistory } = useMedications();
  const [chartData, setChartData] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);

  const loadData = async () => {
    if (!id) return;
    setLoading(true);
    const data = await fetchAdherenceHistory(id);
    setChartData(data);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleExport = async () => {
    if (!id) return;
    setExporting(true);

    try {
      // Fetch elder profile to get the name
      const { data: profile } = await supabase
        .from('profiles')
        .select('first_name, last_name')
        .eq('id', id)
        .single();

      const elderName = profile ? `${profile.first_name} ${profile.last_name}` : 'Unknown Patient';

      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 6);
      pastDate.setHours(0, 0, 0, 0);

      // Fetch last 7 days of schedules
      const { data: schedules } = await supabase
        .from('schedules')
        .select('*, medication:medications(*)')
        .eq('user_id', id)
        .gte('scheduled_time', pastDate.toISOString())
        .order('scheduled_time', { ascending: false });

      // Fetch last 7 days of side effects
      const { data: sideEffects } = await supabase
        .from('side_effects')
        .select('*, medication:medications(*)')
        .eq('user_id', id)
        .gte('reported_at', pastDate.toISOString())
        .order('reported_at', { ascending: false });

      // Calculate average adherence
      let adherenceScore = 0;
      if (chartData?.datasets?.[0]?.data) {
        const scores = chartData.datasets[0].data;
        if (scores.length > 0) {
          adherenceScore = Math.round(scores.reduce((a: number, b: number) => a + b, 0) / scores.length);
        }
      }

      await generateAndShareDoctorReport({
        elderName,
        reportDate: new Date().toLocaleDateString(),
        adherenceScore,
        schedules: schedules || [],
        sideEffects: sideEffects || []
      });

    } catch (err) {
      console.error(err);
      Alert.alert('Error', 'Failed to generate export.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <ScrollView 
      contentContainerStyle={styles.container}
      refreshControl={<RefreshControl refreshing={loading} onRefresh={loadData} />}
    >
      <Text style={styles.header}>Elder Adherence</Text>
      <Text style={styles.subtitle}>Monitor the medication adherence rate over the last 7 days.</Text>
      
      <AdherenceChart data={chartData} loading={loading} />

      <Button 
        title="Export Report to PDF"
        onPress={handleExport}
        loading={exporting}
        style={styles.exportBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    padding: Layout.spacing.lg,
    backgroundColor: Colors.light.background,
  },
  header: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  subtitle: {
    fontSize: Typography.sizes.md,
    color: Colors.light.textMuted,
    marginBottom: Layout.spacing.lg,
    marginTop: Layout.spacing.xs,
  },
  exportBtn: {
    marginTop: Layout.spacing.xl,
  }
});
