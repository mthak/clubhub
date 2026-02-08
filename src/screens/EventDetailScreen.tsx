import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockEvents } from '../data/mockData';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type EventDetailProps = NativeStackScreenProps<RootStackParamList, 'EventDetail'>;

export function EventDetailScreen({ route, navigation }: EventDetailProps) {
  const event = mockEvents.find((e) => e.id === route.params.eventId);

  if (!event) {
    return (
      <Screen>
        <Text style={styles.error}>Event not found</Text>
      </Screen>
    );
  }

  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);

  const handleSignUp = () => {
    // In a real app, would open sign-up form or external link
    alert('Sign-up form would open here. Connect to your backend to enable registration.');
  };

  const handleAddToCalendar = async () => {
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(event.title)}&dates=${startDate.toISOString().replace(/[-:]/g, '').split('.')[0]}/${endDate.toISOString().replace(/[-:]/g, '').split('.')[0]}&details=${encodeURIComponent(event.description)}&location=${encodeURIComponent(event.location)}`;
    try {
      await Linking.openURL(url);
    } catch (e) {
      alert('Could not open calendar. Copy event details manually.');
    }
  };

  return (
    <Screen>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
          <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
        </TouchableOpacity>
        <Text style={styles.title} numberOfLines={2}>{event.title}</Text>
      </View>

      <View style={styles.card}>
        <View style={styles.meta}>
          <Text style={styles.club}>{event.clubName}</Text>
          {event.isInterCollege && (
            <View style={styles.badge}>
              <Text style={styles.badgeText}>Inter-College</Text>
            </View>
          )}
        </View>
        <Text style={styles.description}>{event.description}</Text>
        <View style={styles.detail}>
          <Ionicons name="calendar" size={20} color={theme.colors.primary.main} />
          <Text style={styles.detailText}>
            {startDate.toLocaleString('en-US', { weekday: 'long', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' })} - {endDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
          </Text>
        </View>
        <View style={styles.detail}>
          <Ionicons name="location" size={20} color={theme.colors.primary.main} />
          <Text style={styles.detailText}>{event.location}</Text>
        </View>
        {event.signUpDeadline && (
          <View style={styles.deadline}>
            <Ionicons name="time" size={20} color={theme.colors.accent.warning} />
            <Text style={styles.deadlineText}>Sign up by {new Date(event.signUpDeadline).toLocaleString()}</Text>
          </View>
        )}
      </View>

      <View style={styles.actions}>
        <TouchableOpacity style={styles.primaryBtn} onPress={handleSignUp}>
          <Text style={styles.primaryBtnText}>Sign Up</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={handleAddToCalendar}>
          <Ionicons name="calendar-outline" size={20} color={theme.colors.primary.main} />
          <Text style={styles.secondaryBtnText}>Add to Calendar</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  backBtn: {
    padding: theme.spacing.sm,
    marginRight: theme.spacing.sm,
  },
  title: {
    flex: 1,
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
  },
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  club: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
  },
  badge: {
    backgroundColor: theme.colors.secondary.main,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 2,
    borderRadius: theme.borderRadius.sm,
  },
  badgeText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.white,
    fontWeight: theme.typography.weights.semibold,
  },
  description: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 24,
    marginBottom: theme.spacing.lg,
  },
  detail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  detailText: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.primary,
  },
  deadline: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.md,
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral.border,
  },
  deadlineText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.accent.warning,
    fontWeight: theme.typography.weights.medium,
  },
  actions: {
    gap: theme.spacing.md,
  },
  primaryBtn: {
    backgroundColor: theme.colors.primary.main,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
  },
  primaryBtnText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.white,
  },
  secondaryBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    borderWidth: 2,
    borderColor: theme.colors.primary.main,
  },
  secondaryBtnText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.primary.main,
  },
  error: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.accent.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
