import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { Badge } from '../types';

interface BadgeDisplayProps {
  badge: Badge;
  size?: 'sm' | 'md';
}

const iconMap: Record<string, string> = {
  star: 'star',
  fire: 'flame',
  trophy: 'trophy',
  people: 'people',
};

export function BadgeDisplay({ badge, size = 'md' }: BadgeDisplayProps) {
  const iconName = iconMap[badge.icon] || 'ribbon';
  const isSmall = size === 'sm';

  return (
    <View style={[styles.container, isSmall && styles.small]}>
      <View style={[styles.iconWrapper, isSmall && styles.iconSmall]}>
        <Ionicons name={iconName as any} size={isSmall ? 16 : 24} color={theme.colors.accent.warning} />
      </View>
      <View style={styles.textContainer}>
        <Text style={[styles.name, isSmall && styles.nameSmall]} numberOfLines={1}>{badge.name}</Text>
        {!isSmall && (
          <Text style={styles.description} numberOfLines={2}>{badge.description}</Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    marginRight: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  small: {
    padding: theme.spacing.xs,
  },
  iconWrapper: {
    width: 44,
    height: 44,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: `${theme.colors.accent.warning}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.sm,
  },
  iconSmall: {
    width: 32,
    height: 32,
  },
  textContainer: {
    flex: 1,
  },
  name: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
  },
  nameSmall: {
    fontSize: theme.typography.sizes.xs,
  },
  description: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
    marginTop: 2,
  },
});
