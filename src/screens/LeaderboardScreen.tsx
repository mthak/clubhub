import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockUser } from '../data/mockData';

// Mock leaderboard data
const leaderboardData = [
  { id: '1', name: 'Sam Champion', points: 1250, rank: 1, college: 'Sample College' },
  { id: '2', name: 'Jordan Active', points: 980, rank: 2, college: 'Sample College' },
  { id: '3', name: mockUser.name, points: mockUser.points, rank: 3, college: mockUser.collegeName },
  { id: '4', name: 'Casey Involved', points: 320, rank: 4, college: 'Sample College' },
  { id: '5', name: 'Alex Engaged', points: 280, rank: 5, college: 'Sample College' },
];

export function LeaderboardScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const renderItem = ({ item, index }: { item: typeof leaderboardData[0]; index: number }) => {
    const isCurrentUser = item.name === mockUser.name;
    const rankColors = ['#FFD700', '#C0C0C0', '#CD7F32'];
    const rankColor = rankColors[index] || theme.colors.neutral.text.secondary;

    return (
      <View style={[styles.row, isCurrentUser && styles.currentUserRow]}>
        <View style={[styles.rankBadge, { backgroundColor: `${rankColor}30` }]}>
          <Text style={[styles.rank, { color: rankColor }]}>{item.rank}</Text>
        </View>
        <View style={styles.userInfo}>
          <Text style={styles.name} numberOfLines={1}>
            {item.name} {isCurrentUser && '(You)'}
          </Text>
          <Text style={styles.college}>{item.college}</Text>
        </View>
        <View style={styles.points}>
          <Ionicons name="trophy" size={18} color={theme.colors.accent.warning} />
          <Text style={styles.pointsText}>{item.points}</Text>
        </View>
      </View>
    );
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Leaderboard</Text>
        <Text style={styles.subtitle}>Top participants this month</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="trophy" size={32} color={theme.colors.accent.warning} />
        <View style={styles.infoText}>
          <Text style={styles.infoTitle}>Gamification</Text>
          <Text style={styles.infoDesc}>Earn points by attending events, participating in activities, and achieving milestones!</Text>
        </View>
      </View>

      <FlatList
        data={leaderboardData}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        scrollEnabled={false}
        style={styles.list}
      />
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
  },
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${theme.colors.accent.warning}15`,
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
  list: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.surface,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginBottom: theme.spacing.sm,
    gap: theme.spacing.md,
  },
  currentUserRow: {
    borderWidth: 2,
    borderColor: theme.colors.primary.main,
  },
  rankBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rank: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.bold,
  },
  userInfo: {
    flex: 1,
  },
  name: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
  },
  college: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
    marginTop: 2,
  },
  points: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  pointsText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
  },
});
