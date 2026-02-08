import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockPolls } from '../data/mockData';
import type { Poll } from '../types';

export function PollsScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const [polls, setPolls] = useState<Poll[]>(mockPolls);

  const handleVote = (pollId: string, optionId: string) => {
    setPolls((prev) =>
      prev.map((p) => {
        if (p.id !== pollId || p.hasVoted) return p;
        return {
          ...p,
          hasVoted: true,
          options: p.options.map((o) => (o.id === optionId ? { ...o, votes: o.votes + 1 } : o)),
          totalVotes: p.totalVotes + 1,
        };
      })
    );
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Interactive Polls</Text>
        <Text style={styles.subtitle}>Vote on upcoming events or suggest new ideas</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="people" size={32} color={theme.colors.primary.main} />
        <Text style={styles.infoText}>Your vote shapes campus activities! Participate in polls to influence events and club decisions.</Text>
      </View>

      {polls.map((poll) => (
        <View key={poll.id} style={styles.card}>
          <Text style={styles.question}>{poll.question}</Text>
          <Text style={styles.typeLabel}>{poll.type === 'event_vote' ? 'Event Vote' : poll.type === 'suggestion' ? 'Suggestion' : 'General'}</Text>
          {poll.options.map((option) => {
            const percent = poll.totalVotes > 0 ? Math.round((option.votes / poll.totalVotes) * 100) : 0;
            return (
              <TouchableOpacity
                key={option.id}
                style={[styles.option, poll.hasVoted && styles.optionDisabled]}
                onPress={() => handleVote(poll.id, option.id)}
                disabled={poll.hasVoted}
              >
                <View style={styles.optionContent}>
                  <Text style={styles.optionText}>{option.text}</Text>
                  <Text style={styles.optionVotes}>{option.votes} votes ({percent}%)</Text>
                </View>
                <View style={styles.optionBar}>
                  <View style={[styles.optionBarFill, { width: `${percent}%` }]} />
                </View>
              </TouchableOpacity>
            );
          })}
          {poll.hasVoted && <Text style={styles.votedText}>Thanks for voting!</Text>}
          <Text style={styles.endDate}>Poll ends {new Date(poll.endDate).toLocaleDateString()}</Text>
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
    backgroundColor: `${theme.colors.primary.main}15`,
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
  question: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: theme.spacing.xs },
  typeLabel: { fontSize: theme.typography.sizes.xs, color: theme.colors.primary.main, marginBottom: theme.spacing.md },
  option: { marginBottom: theme.spacing.sm },
  optionDisabled: { opacity: 0.9 },
  optionContent: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  optionText: { flex: 1, fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.primary },
  optionVotes: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.secondary },
  optionBar: { height: 6, backgroundColor: theme.colors.neutral.border, borderRadius: 3, overflow: 'hidden' },
  optionBarFill: { height: '100%', backgroundColor: theme.colors.primary.main, borderRadius: 3 },
  votedText: { fontSize: theme.typography.sizes.sm, color: theme.colors.accent.success, marginTop: theme.spacing.sm, fontWeight: theme.typography.weights.medium },
  endDate: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.tertiary, marginTop: theme.spacing.sm },
});
