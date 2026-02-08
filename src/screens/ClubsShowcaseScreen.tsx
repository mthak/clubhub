import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockClubShowcases } from '../data/mockData';

export function ClubsShowcaseScreen({ navigation }: { navigation: { goBack: () => void } }) {
  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Clubs Showcase</Text>
        <Text style={styles.subtitle}>Monthly features on clubs' achievements and activities</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="ribbon" size={32} color={theme.colors.secondary.main} />
        <Text style={styles.infoText}>Celebrating clubs that go above and beyond each month!</Text>
      </View>

      {mockClubShowcases.map((showcase) => (
        <View key={showcase.id} style={styles.card}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{showcase.month} {showcase.year}</Text>
          </View>
          <Text style={styles.clubName}>{showcase.clubName}</Text>
          <Text style={styles.showcaseTitle}>{showcase.title}</Text>
          <Text style={styles.highlightsTitle}>Highlights</Text>
          {showcase.highlights.map((h, i) => (
            <View key={i} style={styles.listItem}>
              <Ionicons name="checkmark-circle" size={18} color={theme.colors.accent.success} />
              <Text style={styles.listText}>{h}</Text>
            </View>
          ))}
          <Text style={styles.achievementsTitle}>Achievements</Text>
          {showcase.achievements.map((a, i) => (
            <View key={i} style={styles.listItem}>
              <Ionicons name="trophy" size={18} color={theme.colors.accent.warning} />
              <Text style={styles.listText}>{a}</Text>
            </View>
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  backBtn: { alignSelf: 'flex-start', padding: theme.spacing.sm, marginBottom: theme.spacing.md },
  header: { marginBottom: theme.spacing.lg },
  title: { fontSize: theme.typography.sizes.xxl, fontWeight: theme.typography.weights.bold, color: theme.colors.neutral.text.primary, marginBottom: 4 },
  subtitle: { fontSize: theme.typography.sizes.md, color: theme.colors.neutral.text.secondary, lineHeight: 22 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    backgroundColor: `${theme.colors.secondary.main}15`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  infoText: { flex: 1, fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary },
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  badge: { alignSelf: 'flex-start', backgroundColor: theme.colors.secondary.main, paddingHorizontal: theme.spacing.sm, paddingVertical: 4, borderRadius: theme.borderRadius.sm, marginBottom: theme.spacing.sm },
  badgeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.white },
  clubName: { fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.bold, color: theme.colors.primary.main, marginBottom: 4 },
  showcaseTitle: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: theme.spacing.md },
  highlightsTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, marginBottom: theme.spacing.xs },
  achievementsTitle: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, marginTop: theme.spacing.md, marginBottom: theme.spacing.xs },
  listItem: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, marginBottom: 4 },
  listText: { flex: 1, fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary },
});
