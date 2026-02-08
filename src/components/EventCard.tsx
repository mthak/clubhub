import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { Event } from '../types';

interface EventCardProps {
  event: Event;
  onPress: () => void;
  compact?: boolean;
}

const eventTypeIcons: Record<string, string> = {
  trial: 'basketball',
  activity: 'musical-notes',
  tournament: 'trophy',
  workshop: 'school',
  meeting: 'people',
  other: 'calendar',
};

export function EventCard({ event, onPress, compact = false }: EventCardProps) {
  const startDate = new Date(event.startDate);
  const icon = eventTypeIcons[event.type] || 'calendar';
  const s = compact ? compactStyles : styles;

  return (
    <TouchableOpacity style={s.card} onPress={onPress} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={`${event.title}, ${event.type}, ${startDate.toLocaleDateString()}`}>
      <View style={s.header}>
        <View style={[s.iconContainer, event.isInterCollege && s.interCollegeBadge]}>
          <Ionicons name={icon as any} size={compact ? 20 : 24} color={theme.colors.primary.main} />
        </View>
        {event.isInterCollege && (
          <View style={s.interCollegeTag}>
            <Text style={s.interCollegeText}>Inter-College</Text>
          </View>
        )}
      </View>
      <Text style={s.title} numberOfLines={2}>{event.title}</Text>
      <Text style={s.club}>{event.clubName}</Text>
      <View style={s.details}>
        <Ionicons name="calendar-outline" size={compact ? 12 : 14} color={theme.colors.neutral.text.secondary} />
        <Text style={s.detailText}>{startDate.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</Text>
      </View>
      <View style={s.details}>
        <Ionicons name="location-outline" size={compact ? 12 : 14} color={theme.colors.neutral.text.secondary} />
        <Text style={s.detailText} numberOfLines={1}>{event.location}</Text>
      </View>
      {event.signUpDeadline && !compact && (
        <View style={styles.deadline}>
          <Ionicons name="time-outline" size={12} color={theme.colors.accent.warning} />
          <Text style={styles.deadlineText}>Sign up by {new Date(event.signUpDeadline).toLocaleDateString()}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: theme.spacing.sm,
  },
  iconContainer: {
    width: 44,
    height: 44,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  interCollegeBadge: {
    backgroundColor: `${theme.colors.secondary.main}20`,
  },
  interCollegeTag: {
    backgroundColor: theme.colors.secondary.main,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  interCollegeText: {
    color: theme.colors.neutral.white,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold,
  },
  title: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  club: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.primary.main,
    marginBottom: theme.spacing.sm,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 4,
  },
  detailText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    flex: 1,
  },
  deadline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginTop: theme.spacing.sm,
    paddingTop: theme.spacing.sm,
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral.border,
  },
  deadlineText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.accent.warning,
    fontWeight: theme.typography.weights.medium,
  },
});

const compactStyles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.xs,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 4,
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  interCollegeBadge: {
    backgroundColor: `${theme.colors.secondary.main}20`,
  },
  interCollegeTag: {
    backgroundColor: theme.colors.secondary.main,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  interCollegeText: {
    color: theme.colors.neutral.white,
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.semibold,
  },
  title: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 2,
  },
  club: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.primary.main,
    marginBottom: 4,
  },
  details: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 2,
  },
  detailText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
    flex: 1,
  },
});
