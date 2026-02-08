import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockUser, referralRewards } from '../data/mockData';

export function ReferralScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const referralCode = mockUser.referralCode || 'CLUBHUB';
  const referredCount = mockUser.referredCount || 0;

  const handleShare = async () => {
    try {
      await Share.share({
        message: `Join ClubHub - the app for college club activities! Use my code ${referralCode} when you sign up and we both earn rewards. Download now!`,
        title: 'Join ClubHub',
      });
    } catch (e) {}
  };

  const nextMilestone = referralRewards.find((r) => r.referredCount > referredCount);
  const currentReward = referralRewards.filter((r) => r.referredCount <= referredCount).pop();

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Referral Program</Text>
        <Text style={styles.subtitle}>Earn rewards for inviting friends to join ClubHub</Text>
      </View>

      <View style={styles.statsCard}>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{referredCount}</Text>
          <Text style={styles.statLabel}>Friends referred</Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statValue}>{currentReward ? currentReward.pointsReward : 0}</Text>
          <Text style={styles.statLabel}>Points earned</Text>
        </View>
      </View>

      <View style={styles.codeCard}>
        <Text style={styles.codeLabel}>Your referral code</Text>
        <Text style={styles.code}>{referralCode}</Text>
        <TouchableOpacity style={styles.shareBtn} onPress={handleShare}>
          <Ionicons name="share-social" size={22} color={theme.colors.neutral.white} />
          <Text style={styles.shareBtnText}>Share with friends</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Reward milestones</Text>
      {referralRewards.map((r) => (
        <View key={r.referredCount} style={[styles.milestone, referredCount >= r.referredCount && styles.milestoneEarned]}>
          <View style={styles.milestoneLeft}>
            <Ionicons name={referredCount >= r.referredCount ? 'checkmark-circle' : 'ellipse-outline'} size={24} color={referredCount >= r.referredCount ? theme.colors.accent.success : theme.colors.neutral.text.tertiary} />
            <View>
              <Text style={styles.milestoneText}>{r.referredCount} friend{r.referredCount > 1 ? 's' : ''} referred</Text>
              <Text style={styles.milestonePoints}>+{r.pointsReward} points</Text>
            </View>
          </View>
          {referredCount >= r.referredCount && <Text style={styles.earnedText}>Earned</Text>}
        </View>
      ))}

      {nextMilestone && (
        <View style={styles.nextCard}>
          <Ionicons name="trophy" size={28} color={theme.colors.accent.warning} />
          <Text style={styles.nextText}>Refer {nextMilestone.referredCount - referredCount} more to earn +{nextMilestone.pointsReward} points!</Text>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  backBtn: { alignSelf: 'flex-start', padding: theme.spacing.sm, marginBottom: theme.spacing.md },
  header: { marginBottom: theme.spacing.lg },
  title: { fontSize: theme.typography.sizes.xxl, fontWeight: theme.typography.weights.bold, color: theme.colors.neutral.text.primary, marginBottom: 4 },
  subtitle: { fontSize: theme.typography.sizes.md, color: theme.colors.neutral.text.secondary, lineHeight: 22 },
  statsCard: { flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.lg },
  stat: { flex: 1, alignItems: 'center', backgroundColor: theme.colors.neutral.surface, padding: theme.spacing.lg, borderRadius: theme.borderRadius.md, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  statValue: { fontSize: 28, fontWeight: theme.typography.weights.bold, color: theme.colors.primary.main },
  statLabel: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary, marginTop: 4 },
  codeCard: { backgroundColor: theme.colors.primary.main, borderRadius: theme.borderRadius.lg, padding: theme.spacing.lg, alignItems: 'center', marginBottom: theme.spacing.lg },
  codeLabel: { fontSize: theme.typography.sizes.sm, color: 'rgba(255,255,255,0.9)', marginBottom: 4 },
  code: { fontSize: 32, fontWeight: theme.typography.weights.bold, color: theme.colors.neutral.white, letterSpacing: 4, marginBottom: theme.spacing.md },
  shareBtn: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm, backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: theme.spacing.lg, paddingVertical: theme.spacing.sm, borderRadius: theme.borderRadius.md },
  shareBtnText: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.white },
  sectionTitle: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: theme.spacing.md },
  milestone: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: theme.colors.neutral.surface, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, marginBottom: theme.spacing.sm, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  milestoneEarned: { borderLeftWidth: 4, borderLeftColor: theme.colors.accent.success },
  milestoneLeft: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md },
  milestoneText: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.medium, color: theme.colors.neutral.text.primary },
  milestonePoints: { fontSize: theme.typography.sizes.sm, color: theme.colors.accent.success, marginTop: 2 },
  earnedText: { fontSize: theme.typography.sizes.sm, color: theme.colors.accent.success, fontWeight: theme.typography.weights.medium },
  nextCard: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.md, backgroundColor: `${theme.colors.accent.warning}15`, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginTop: theme.spacing.md },
  nextText: { flex: 1, fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.primary, fontWeight: theme.typography.weights.medium },
});
