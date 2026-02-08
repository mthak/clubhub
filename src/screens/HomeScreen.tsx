import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { EventCard } from '../components/EventCard';
import { theme } from '../theme';
import { mockEvents, mockUser } from '../data/mockData';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../navigation/types';
import type { CompositeScreenProps } from '@react-navigation/native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

// Quick tiles - explore features (color + light bg for visibility)
const QUICK_TILES = [
  { key: 'challenges', icon: 'flag', label: 'Challenges', screen: 'Challenges' as const, color: '#D84315', bg: '#FFF3E0' },
  { key: 'polls', icon: 'people', label: 'Polls', screen: 'Polls' as const, color: '#0D47A1', bg: '#E3F2FD' },
  { key: 'showcase', icon: 'ribbon', label: 'Showcase', screen: 'ClubsShowcase' as const, color: '#6A1B9A', bg: '#F3E5F5' },
  { key: 'leaderboard', icon: 'trophy', label: 'Ranking', screen: 'Leaderboard' as const, color: '#E65100', bg: '#FFF8E1' },
];

// Opportunities to make money / earn rewards
const MONEY_OPPORTUNITIES = [
  { key: 'referral', icon: 'share-social', label: 'Refer Friends', screen: 'Referral' as const, color: '#1B5E20', bg: '#E8F5E9' },
  { key: 'shareEarn', icon: 'camera', label: 'Share & Earn', screen: 'UserContent' as const, color: '#01579B', bg: '#E1F5FE' },
  { key: 'sponsorships', icon: 'business', label: 'Sponsors', screen: 'Sponsorship' as const, color: '#6A1B9A', bg: '#F3E5F5' },
  { key: 'merchandise', icon: 'shirt', label: 'Merch', screen: 'Merchandise' as const, color: '#AD1457', bg: '#FCE4EC' },
];

type Props = CompositeScreenProps<
  BottomTabScreenProps<MainTabParamList, 'Home'>,
  NativeStackScreenProps<RootStackParamList>
>;

export function HomeScreen({ navigation }: Props) {
  const rootNav = navigation.getParent();
  const upcomingEvents = mockEvents.slice(0, 3);

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {mockUser.name.split(' ')[0]}!</Text>
          <Text style={styles.subtitle}>What's happening on campus</Text>
        </View>
        <TouchableOpacity
          style={styles.profileBtn}
          onPress={() => navigation.navigate('Profile' as any)}
          accessibilityRole="button"
          accessibilityLabel="Go to profile"
        >
          <Ionicons name="person-circle" size={36} color={theme.colors.primary.main} />
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={styles.pointsCard} onPress={() => rootNav?.navigate('Leaderboard')}>
        <View style={styles.pointsLeft}>
          <Text style={styles.pointsLabel}>Your Points</Text>
          <Text style={styles.pointsValue}>{mockUser.points}</Text>
          <Text style={styles.pointsSubtext}>{mockUser.badges.length} badges · Tap for leaderboard</Text>
        </View>
        <Ionicons name="trophy" size={40} color="rgba(255,255,255,0.9)" />
      </TouchableOpacity>

      <View style={styles.quickRow}>
        <View style={styles.tilesRow}>
          {QUICK_TILES.map((tile) => (
            <TouchableOpacity
              key={tile.key}
              style={[styles.tile, { backgroundColor: tile.bg }]}
              onPress={() => rootNav?.navigate(tile.screen)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={tile.label}
            >
              <Ionicons name={tile.icon as any} size={24} color={tile.color} />
              <Text style={[styles.tileLabel, { color: tile.color }]} numberOfLines={1}>{tile.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Upcoming Events</Text>
          <TouchableOpacity onPress={() => navigation.navigate('Calendar' as any)}>
            <Text style={styles.seeAll}>See all</Text>
          </TouchableOpacity>
        </View>
        {upcomingEvents.slice(0, 3).map((event) => (
          <EventCard
            key={event.id}
            event={event}
            compact
            onPress={() => rootNav?.navigate('EventDetail', { eventId: event.id })}
          />
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Earn & Save</Text>
        <View style={styles.tilesRow}>
          {MONEY_OPPORTUNITIES.map((tile) => (
            <TouchableOpacity
              key={tile.key}
              style={[styles.tile, { backgroundColor: tile.bg }]}
              onPress={() => rootNav?.navigate(tile.screen)}
              activeOpacity={0.7}
              accessibilityRole="button"
              accessibilityLabel={tile.label}
            >
              <Ionicons name={tile.icon as any} size={24} color={tile.color} />
              <Text style={[styles.tileLabel, { color: tile.color }]} numberOfLines={1}>{tile.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  greeting: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    marginTop: 4,
  },
  profileBtn: {
    padding: theme.spacing.xs,
  },
  pointsCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: theme.colors.primary.main,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  pointsLeft: {
    flex: 1,
  },
  pointsLabel: {
    fontSize: theme.typography.sizes.sm,
    color: 'rgba(255,255,255,0.9)',
  },
  pointsValue: {
    fontSize: 28,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.white,
  },
  pointsSubtext: {
    fontSize: theme.typography.sizes.xs,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  section: {
    marginBottom: theme.spacing.md,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.sm,
  },
  seeAll: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
  },
  quickRow: {
    marginBottom: theme.spacing.md,
  },
  tilesRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
  },
  tile: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 10,
    borderRadius: theme.borderRadius.md,
    borderWidth: 1,
    borderColor: 'transparent',
    minHeight: 44,
  },
  tileLabel: {
    fontSize: 13,
    fontWeight: theme.typography.weights.semibold,
  },
});
