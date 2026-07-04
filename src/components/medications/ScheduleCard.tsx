import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { Schedule, ScheduleStatus } from '@/types/medication';

interface ScheduleCardProps {
  schedule: Schedule;
  onTake?: (id: string) => void;
  onSnooze?: (id: string) => void;
}

export const ScheduleCard = ({ schedule, onTake, onSnooze }: ScheduleCardProps) => {
  const { medication, scheduled_time, status } = schedule;

  // Format time (assuming ISO string or HH:mm, simplified for now)
  const timeDate = new Date(scheduled_time);
  const formattedTime = isNaN(timeDate.getTime()) 
    ? scheduled_time 
    : timeDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  const getStatusBadge = (status: ScheduleStatus) => {
    switch (status) {
      case 'taken':
        return <Badge label="Taken" variant="success" />;
      case 'missed':
        return <Badge label="Missed" variant="danger" />;
      case 'snoozed':
        return <Badge label="Snoozed" variant="warning" />;
      default:
        return null;
    }
  };

  return (
    <Card style={styles.card}>
      <View style={styles.leftColumn}>
        <View style={styles.timeContainer}>
          <Text style={styles.timeText}>{formattedTime}</Text>
        </View>
        <View style={styles.infoContainer}>
          <Text style={styles.medName}>{medication?.name || 'Unknown Medication'}</Text>
          <Text style={styles.dosageText}>{medication?.dosage}</Text>
          {medication?.instructions && (
            <Text style={styles.instructionsText}>{medication.instructions}</Text>
          )}
        </View>
      </View>
      
      <View style={styles.rightColumn}>
        {status === 'pending' ? (
          <View style={styles.actionContainer}>
            {onSnooze && (
              <TouchableOpacity onPress={() => onSnooze(schedule.id)} style={styles.iconButton}>
                <Ionicons name="notifications-off-outline" size={24} color={Colors.light.warning} />
              </TouchableOpacity>
            )}
            {onTake && (
              <TouchableOpacity onPress={() => onTake(schedule.id)} style={[styles.iconButton, styles.takeButton]}>
                <Ionicons name="checkmark" size={24} color={Colors.light.surface} />
              </TouchableOpacity>
            )}
          </View>
        ) : (
          getStatusBadge(status)
        )}
      </View>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: Layout.spacing.lg,
  },
  leftColumn: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  timeContainer: {
    width: 70,
    borderRightWidth: 1,
    borderRightColor: Colors.light.border,
    marginRight: Layout.spacing.md,
  },
  timeText: {
    fontSize: Typography.sizes.md,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  infoContainer: {
    flex: 1,
  },
  medName: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
    marginBottom: 2,
  },
  dosageText: {
    fontSize: Typography.sizes.sm,
    color: Colors.light.text,
    marginBottom: 2,
  },
  instructionsText: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
  },
  rightColumn: {
    marginLeft: Layout.spacing.md,
  },
  actionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.sm,
  },
  iconButton: {
    padding: Layout.spacing.sm,
    borderRadius: Layout.borderRadius.full,
    backgroundColor: Colors.light.warning + '20',
  },
  takeButton: {
    backgroundColor: Colors.light.success,
  },
});
