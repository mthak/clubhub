import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { Club } from '../types';

interface ClubCardProps {
  club: Club;
  onPress: () => void;
}

export function ClubCard({ club, onPress }: ClubCardProps) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={`${club.name}, ${club.memberCount} members`}>
      <View style={styles.iconContainer}>
        <Ionicons name="people" size={28} color={theme.colors.primary.main} />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.name} numberOfLines={1}>{club.name}</Text>
          {club.isInterCollege && (
            <View style={styles.badge}>
              <Ionicons name="globe-outline" size={12} color={theme.colors.secondary.main} />
            </View>
          )}
        </View>
        <Text style={styles.description} numberOfLines={2}>{club.description}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Ionicons name="people-outline" size={14} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.statText}>{club.memberCount}</Text>
          </View>
          <View style={styles.stat}>
            <Ionicons name="calendar-outline" size={14} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.statText}>{club.upcomingEvents} events</Text>
          </View>
        </View>
      </View>
      <Ionicons name="chevron-forward" size={20} color={theme.colors.neutral.text.tertiary} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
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
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: theme.borderRadius.md,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.xs,
  },
  name: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
  },
  badge: {
    padding: 2,
  },
  description: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    marginTop: 2,
    marginBottom: theme.spacing.xs,
  },
  stats: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  stat: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  statText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
  },
});
