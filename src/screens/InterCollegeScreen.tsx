import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { EventCard } from '../components/EventCard';
import { theme } from '../theme';
import { mockEvents, mockTournaments } from '../data/mockData';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type InterCollegeProps = NativeStackScreenProps<RootStackParamList, 'InterCollege'>;

export function InterCollegeScreen({ navigation }: InterCollegeProps) {
  const interCollegeEvents = mockEvents.filter((e) => e.isInterCollege);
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
        <Text style={styles.title}>Inter-College Events</Text>
        <Text style={styles.subtitle}>Connect with other colleges. Tournaments, joint events, and collaborations.</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="globe" size={32} color={theme.colors.secondary.main} />
        <View style={styles.infoText}>
          <Text style={styles.infoTitle}>Cross-Campus Collaboration</Text>
          <Text style={styles.infoDesc}>Find tournaments, joint workshops, and events open to multiple colleges.</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Tournaments</Text>
      {mockTournaments.map((tournament) => (
        <View key={tournament.id} style={styles.tournamentCard}>
          <View style={styles.tournamentHeader}>
            <Ionicons name="trophy" size={28} color={theme.colors.accent.warning} />
            <Text style={styles.tournamentName}>{tournament.name}</Text>
          </View>
          <Text style={styles.tournamentDesc}>{tournament.description}</Text>
          <View style={styles.tournamentMeta}>
            <View style={styles.metaItem}>
              <Ionicons name="calendar" size={16} color={theme.colors.neutral.text.secondary} />
              <Text style={styles.metaText}>
                {new Date(tournament.startDate).toLocaleDateString()} - {new Date(tournament.endDate).toLocaleDateString()}
              </Text>
            </View>
            <View style={styles.metaItem}>
              <Ionicons name="school" size={16} color={theme.colors.neutral.text.secondary} />
              <Text style={styles.metaText}>{tournament.participatingColleges.join(', ')}</Text>
            </View>
          </View>
          <View style={[styles.statusBadge, tournament.status === 'upcoming' && styles.statusUpcoming]}>
            <Text style={styles.statusText}>{tournament.status}</Text>
          </View>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Upcoming Inter-College Events</Text>
      {interCollegeEvents.length > 0 ? (
        interCollegeEvents.map((event) => (
          <EventCard key={event.id} event={event} onPress={() => navigateToEvent(event.id)} />
        ))
      ) : (
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>No inter-college events at the moment.</Text>
          <Text style={styles.emptySubtext}>Check back soon for tournaments and collaborations!</Text>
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
    marginBottom: theme.spacing.lg,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 22,
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${theme.colors.secondary.main}15`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
  },
  infoTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  infoDesc: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 20,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.md,
    marginTop: theme.spacing.md,
  },
  tournamentCard: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  tournamentHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  tournamentName: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
  },
  tournamentDesc: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 20,
    marginBottom: theme.spacing.md,
  },
  tournamentMeta: {
    gap: theme.spacing.xs,
  },
  metaItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
  },
  metaText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    flex: 1,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    marginTop: theme.spacing.md,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 4,
    borderRadius: theme.borderRadius.sm,
    backgroundColor: theme.colors.accent.info + '30',
  },
  statusUpcoming: {
    backgroundColor: theme.colors.accent.success + '30',
  },
  statusText: {
    fontSize: theme.typography.sizes.xs,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.neutral.text.primary,
    textTransform: 'capitalize',
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
  },
  emptySubtext: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.tertiary,
    marginTop: 4,
  },
});
