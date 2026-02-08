import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { BadgeDisplay } from '../components/BadgeDisplay';
import { theme } from '../theme';
import { mockUser } from '../data/mockData';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../navigation/types';

type ProfileProps = BottomTabScreenProps<MainTabParamList, 'Profile'>;

export function ProfileScreen({ navigation }: ProfileProps) {
  const rootNav = navigation.getParent();

  const menuItems = [
    { icon: 'trophy', label: 'Leaderboard', onPress: () => rootNav?.navigate('Leaderboard') },
    { icon: 'flag', label: 'Challenges & Quests', onPress: () => rootNav?.navigate('Challenges') },
    { icon: 'ribbon', label: 'Clubs Showcase', onPress: () => rootNav?.navigate('ClubsShowcase') },
    { icon: 'people', label: 'Interactive Polls', onPress: () => rootNav?.navigate('Polls') },
    { icon: 'camera', label: 'Share & Earn Points', onPress: () => rootNav?.navigate('UserContent') },
    { icon: 'chatbubbles', label: 'Feedback & Suggestions', onPress: () => rootNav?.navigate('Feedback') },
    { icon: 'business', label: 'Sponsorships', onPress: () => rootNav?.navigate('Sponsorship') },
    { icon: 'globe', label: 'Inter-College Events', onPress: () => rootNav?.navigate('InterCollege') },
    { icon: 'library', label: 'Resource Library', onPress: () => rootNav?.navigate('Resources') },
    { icon: 'shirt', label: 'Merchandise', onPress: () => rootNav?.navigate('Merchandise') },
    { icon: 'share-social', label: 'Referral Program', onPress: () => rootNav?.navigate('Referral') },
  ];

  return (
    <Screen>
      <View style={styles.profileHeader}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={48} color={theme.colors.primary.main} />
        </View>
        <Text style={styles.name}>{mockUser.name}</Text>
        <Text style={styles.college}>{mockUser.collegeName}</Text>
        <View style={styles.stats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{mockUser.points}</Text>
            <Text style={styles.statLabel}>Points</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{mockUser.badges.length}</Text>
            <Text style={styles.statLabel}>Badges</Text>
          </View>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{mockUser.interests?.length || 0}</Text>
            <Text style={styles.statLabel}>Interests</Text>
          </View>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>My Badges</Text>
        <View style={styles.badges}>
          {mockUser.badges.map((badge) => (
            <BadgeDisplay key={badge.id} badge={badge} size="sm" />
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Menu</Text>
        <View style={styles.menu}>
          {menuItems.map((item) => (
            <TouchableOpacity
              key={item.label}
              style={styles.menuItem}
              onPress={item.onPress}
              accessibilityRole="button"
              accessibilityLabel={item.label}
            >
              <Ionicons name={item.icon as any} size={24} color={theme.colors.primary.main} />
              <Text style={styles.menuLabel}>{item.label}</Text>
              <Ionicons name="chevron-forward" size={20} color={theme.colors.neutral.text.tertiary} />
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  profileHeader: {
    alignItems: 'center',
    paddingVertical: theme.spacing.lg,
    marginBottom: theme.spacing.lg,
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    backgroundColor: `${theme.colors.primary.main}20`,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  name: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  college: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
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
  section: {
    marginBottom: theme.spacing.lg,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.md,
  },
  badges: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  menu: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: theme.spacing.md,
    gap: theme.spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.neutral.border,
  },
  menuLabel: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.neutral.text.primary,
  },
});
