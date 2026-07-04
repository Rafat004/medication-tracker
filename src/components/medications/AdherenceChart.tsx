import React from 'react';
import { View, Text, StyleSheet, Dimensions, ActivityIndicator, Platform } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';

interface ChartData {
  labels: string[];
  datasets: { data: number[] }[];
}

interface AdherenceChartProps {
  data: ChartData | null | any[];
  loading?: boolean;
}

export const AdherenceChart = ({ data, loading }: AdherenceChartProps) => {
  if (loading) {
    return (
      <View style={[styles.container, styles.center]}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    );
  }

  // If data is empty array or missing valid datasets
  if (!data || Array.isArray(data) || !data.datasets || data.datasets[0].data.length === 0) {
    return (
      <View style={[styles.container, styles.center]}>
        <Text style={styles.emptyText}>Not enough data to display chart.</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>7-Day Adherence</Text>
      <LineChart
        data={data as any}
        width={Math.max(Dimensions.get('window').width - (Layout.spacing.lg * 2), 300)}
        height={220}
        yAxisLabel=""
        yAxisSuffix="%"
        chartConfig={{
          backgroundColor: Colors.light.surface,
          backgroundGradientFrom: Colors.light.surface,
          backgroundGradientTo: Colors.light.surface,
          decimalPlaces: 0,
          color: (opacity = 1) => `rgba(13, 148, 136, ${opacity})`, // primary color
          labelColor: (opacity = 1) => `rgba(100, 116, 139, ${opacity})`, // textMuted
          style: {
            borderRadius: 16,
          },
          propsForDots: {
            r: '4',
            strokeWidth: '2',
            stroke: Colors.light.primary,
          },
        }}
        bezier
        style={styles.chart}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.light.surface,
    borderRadius: Layout.borderRadius.lg,
    padding: Layout.spacing.md,
    marginVertical: Layout.spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  center: {
    height: 220,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
    marginBottom: Layout.spacing.lg,
    textAlign: 'center'
  },
  chart: {
    marginVertical: 8,
    borderRadius: 16,
  },
  emptyText: {
    color: Colors.light.textMuted,
    fontStyle: 'italic',
  }
});
