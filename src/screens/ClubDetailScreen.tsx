import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { EventCard } from '../components/EventCard';
import { theme } from '../theme';
import { mockClubs, mockEvents } from '../data/mockData';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type ClubDetailProps = NativeStackScreenProps<RootStackParamList, 'ClubDetail'>;

export function ClubDetailScreen({ route, navigation }: ClubDetailProps) {
  const club = mockClubs.find((c) => c.id === route.params.clubId);
  const clubEvents = club ? mockEvents.filter((e) => e.clubId === club.id) : [];

  if (!club) {
    return (
      <Screen>
        <Text style={styles.error}>Club not found</Text>
      </Screen>
    );
  }

  const rootNav = navigation.getParent();
  const navigateToEvent = (eventId: string) => {
    rootNav?.navigate('EventDetail', { eventId });
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <View style={styles.iconContainer}>
          <Ionicons name="people" size={48} color={theme.colors.primary.main} />
        </View>
        <Text style={styles.name}>{club.name}</Text>
        <Text style={styles.category}>{club.category}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{club.memberCount}</Text>
            <Text style={styles.statLabel}>Members</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{club.upcomingEvents}</Text>
            <Text style={styles.statLabel}>Upcoming</Text>
          </View>
        </View>
      </View>

      <Text style={styles.description}>{club.description}</Text>

      <Text style={styles.sectionTitle}>Upcoming Events</Text>
      {clubEvents.length > 0 ? (
        clubEvents.map((event) => (
          <EventCard key={event.id} event={event} onPress={() => navigateToEvent(event.id)} />
        ))
      ) : (
        <View style={styles.emptyState}>
          <Ionicons name="calendar-outline" size={40} color={theme.colors.neutral.text.tertiary} />
          <Text style={styles.emptyText}>No upcoming events</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    alignSelf: 'flex-start',
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  header: {
    alignItems: 'center',
    marginBottom: theme.spacing.lg,
  },
  iconContainer: {
    width: 96,
    height: 96,
    borderRadius: theme.borderRadius.lg,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  name: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
    textAlign: 'center',
  },
  category: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
    marginBottom: theme.spacing.md,
  },
  stats: {
    flexDirection: 'row',
    gap: theme.spacing.xl,
  },
  stat: {
    alignItems: 'center',
  },
  statValue: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.primary.main,
  },
  statLabel: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
    marginTop: 2,
  },
  description: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 24,
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    marginTop: theme.spacing.sm,
  },
  error: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.accent.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
