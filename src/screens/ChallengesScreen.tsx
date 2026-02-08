import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockChallenges } from '../data/mockData';

export function ChallengesScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const getProgressPercent = (progress: number, target: number) => Math.min(100, Math.round((progress / target) * 100));

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Challenges & Quests</Text>
        <Text style={styles.subtitle}>Weekly and monthly challenges to earn points and stay engaged</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="trophy" size={32} color={theme.colors.accent.warning} />
        <View style={styles.infoText}>
          <Text style={styles.infoTitle}>Complete challenges for rewards</Text>
          <Text style={styles.infoDesc}>Earn bonus points by completing weekly and monthly activities related to clubs and campus life.</Text>
        </View>
      </View>

      {mockChallenges.map((challenge) => {
        const percent = getProgressPercent(challenge.progress, challenge.target);
        const isCompleted = challenge.isCompleted || challenge.progress >= challenge.target;

        return (
          <View key={challenge.id} style={[styles.card, isCompleted && styles.cardCompleted]}>
            <View style={styles.cardHeader}>
              <View style={[styles.typeBadge, challenge.type === 'weekly' ? styles.weeklyBadge : styles.monthlyBadge]}>
                <Text style={styles.typeText}>{challenge.type}</Text>
              </View>
              <Text style={styles.points}>+{challenge.pointsReward} pts</Text>
            </View>
            <Text style={styles.challengeTitle}>{challenge.title}</Text>
            <Text style={styles.challengeDesc}>{challenge.description}</Text>
            <View style={styles.progressBar}>
              <View style={[styles.progressFill, { width: `${percent}%` }]} />
            </View>
            <Text style={styles.progressText}>{challenge.progress} / {challenge.target} {challenge.unit}</Text>
            <Text style={styles.endDate}>Ends {new Date(challenge.endDate).toLocaleDateString()}</Text>
          </View>
        );
      })}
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
    backgroundColor: `${theme.colors.accent.warning}15`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
    alignItems: 'center',
  },
  infoText: { flex: 1 },
  infoTitle: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: 4 },
  infoDesc: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary, lineHeight: 20 },
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  cardCompleted: { borderLeftWidth: 4, borderLeftColor: theme.colors.accent.success },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm },
  typeBadge: { paddingHorizontal: theme.spacing.sm, paddingVertical: 4, borderRadius: theme.borderRadius.sm },
  weeklyBadge: { backgroundColor: `${theme.colors.primary.main}20` },
  monthlyBadge: { backgroundColor: `${theme.colors.secondary.main}20` },
  typeText: { fontSize: theme.typography.sizes.xs, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, textTransform: 'capitalize' },
  points: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.accent.warning },
  challengeTitle: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: 4 },
  challengeDesc: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary, marginBottom: theme.spacing.md },
  progressBar: { height: 8, backgroundColor: theme.colors.neutral.border, borderRadius: 4, overflow: 'hidden', marginBottom: theme.spacing.xs },
  progressFill: { height: '100%', backgroundColor: theme.colors.primary.main, borderRadius: 4 },
  progressText: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.secondary, marginBottom: 4 },
  endDate: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.tertiary },
});
