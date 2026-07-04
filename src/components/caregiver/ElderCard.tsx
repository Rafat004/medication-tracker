import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Colors } from '@/constants/colors';
import { Typography } from '@/constants/typography';
import { Layout } from '@/constants/layout';
import { ElderConnection, ElderStatus } from '@/types/family';

interface ElderCardProps {
  connection: ElderConnection;
  onPress?: (connectionId: string) => void;
}

export const ElderCard = ({ connection, onPress }: ElderCardProps) => {
  const { elder_profile, current_status, adherence_rate, last_active } = connection;
  const name = elder_profile ? `${elder_profile.first_name} ${elder_profile.last_name}` : 'Unknown Elder';
  
  // Create initials for avatar placeholder
  const initials = elder_profile 
    ? `${elder_profile.first_name.charAt(0)}${elder_profile.last_name.charAt(0)}` 
    : '?';

  const getStatusDisplay = (status?: ElderStatus) => {
    switch (status) {
      case 'ok':
        return <Badge label="All Good" variant="success" />;
      case 'missed_dose':
        return <Badge label="Missed Dose" variant="danger" />;
      case 'needs_refill':
        return <Badge label="Needs Refill" variant="warning" />;
      case 'sos':
        return <Badge label="SOS Alert" variant="danger" />;
      default:
        return <Badge label="Unknown" variant="info" />;
    }
  };

  const getAdherenceColor = (rate?: number) => {
    if (rate === undefined) return Colors.light.textMuted;
    if (rate >= 90) return Colors.light.success;
    if (rate >= 75) return Colors.light.warning;
    return Colors.light.danger;
  };

  return (
    <TouchableOpacity onPress={() => onPress?.(connection.id)} activeOpacity={0.7}>
      <Card style={styles.card}>
        <View style={styles.headerRow}>
          <View style={styles.profileSection}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{initials}</Text>
            </View>
            <View>
              <Text style={styles.name}>{name}</Text>
              {last_active && (
                <Text style={styles.lastActiveText}>Active: {last_active}</Text>
              )}
            </View>
          </View>
          {getStatusDisplay(current_status)}
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statLabel}>Adherence</Text>
            <Text style={[styles.statValue, { color: getAdherenceColor(adherence_rate) }]}>
              {adherence_rate !== undefined ? `${adherence_rate}%` : 'N/A'}
            </Text>
          </View>
          <Ionicons name="chevron-forward" size={24} color={Colors.light.border} />
        </View>
      </Card>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    padding: Layout.spacing.lg,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Layout.spacing.md,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Layout.spacing.md,
  },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.light.primary + '20',
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarText: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.primary,
  },
  name: {
    fontSize: Typography.sizes.lg,
    fontWeight: Typography.weights.bold,
    color: Colors.light.text,
  },
  lastActiveText: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
    marginTop: 2,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    borderTopWidth: 1,
    borderTopColor: Colors.light.border,
    paddingTop: Layout.spacing.md,
  },
  statBox: {
    gap: 4,
  },
  statLabel: {
    fontSize: Typography.sizes.xs,
    color: Colors.light.textMuted,
    textTransform: 'uppercase',
  },
  statValue: {
    fontSize: Typography.sizes.xl,
    fontWeight: Typography.weights.bold,
  },
});
