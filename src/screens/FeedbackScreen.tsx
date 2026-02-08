import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';

export function FeedbackScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const [type, setType] = useState<'event' | 'suggestion' | 'general'>('suggestion');
  const [content, setContent] = useState('');
  const [rating, setRating] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!content.trim()) {
      alert('Please enter your feedback.');
      return;
    }
    setSubmitted(true);
    setContent('');
    setRating(0);
    alert('Thank you for your feedback! We\'ll review it and get back to you.');
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Feedback & Suggestions</Text>
        <Text style={styles.subtitle}>Help us improve ClubHub. Share your thoughts on events or suggest new activities.</Text>
      </View>

      {submitted ? (
        <View style={styles.successCard}>
          <Ionicons name="checkmark-circle" size={64} color={theme.colors.accent.success} />
          <Text style={styles.successText}>Feedback submitted!</Text>
          <TouchableOpacity onPress={() => setSubmitted(false)} style={styles.submitAnother}>
            <Text style={styles.submitAnotherText}>Submit another</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <Text style={styles.label}>Type</Text>
          <View style={styles.typeSelector}>
            {(['suggestion', 'event', 'general'] as const).map((t) => (
              <TouchableOpacity
                key={t}
                style={[styles.typeBtn, type === t && styles.typeBtnActive]}
                onPress={() => setType(t)}
              >
                <Text style={[styles.typeBtnText, type === t && styles.typeBtnTextActive]}>
                  {t.charAt(0).toUpperCase() + t.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {type === 'event' && (
            <>
              <Text style={styles.label}>Rating (optional)</Text>
              <View style={styles.ratingRow}>
                {[1, 2, 3, 4, 5].map((r) => (
                  <TouchableOpacity
                    key={r}
                    onPress={() => setRating(r)}
                    style={styles.starBtn}
                    accessibilityRole="button"
                    accessibilityLabel={`Rate ${r} stars`}
                  >
                    <Ionicons
                      name={rating >= r ? 'star' : 'star-outline'}
                      size={32}
                      color={theme.colors.accent.warning}
                    />
                  </TouchableOpacity>
                ))}
              </View>
            </>
          )}

          <Text style={styles.label}>Your feedback</Text>
          <TextInput
            style={styles.input}
            placeholder="Share your feedback or suggest a new activity..."
            placeholderTextColor={theme.colors.neutral.text.tertiary}
            value={content}
            onChangeText={setContent}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            accessibilityLabel="Feedback text input"
          />

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Submit Feedback</Text>
          </TouchableOpacity>
        </>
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
  label: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.medium,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.sm,
    marginTop: theme.spacing.md,
  },
  typeSelector: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
  },
  typeBtn: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.md,
    backgroundColor: theme.colors.neutral.surface,
    borderWidth: 1,
    borderColor: theme.colors.neutral.border,
  },
  typeBtnActive: {
    backgroundColor: theme.colors.primary.main,
    borderColor: theme.colors.primary.main,
  },
  typeBtnText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
  },
  typeBtnTextActive: {
    color: theme.colors.neutral.white,
    fontWeight: theme.typography.weights.medium,
  },
  ratingRow: {
    flexDirection: 'row',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.sm,
  },
  starBtn: {
    padding: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.primary,
    borderWidth: 1,
    borderColor: theme.colors.neutral.border,
    minHeight: 120,
  },
  submitBtn: {
    backgroundColor: theme.colors.primary.main,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    alignItems: 'center',
    marginTop: theme.spacing.xl,
  },
  submitBtnText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.white,
  },
  successCard: {
    alignItems: 'center',
    padding: theme.spacing.xl,
    backgroundColor: `${theme.colors.accent.success}15`,
    borderRadius: theme.borderRadius.lg,
  },
  successText: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.accent.success,
    marginTop: theme.spacing.md,
  },
  submitAnother: {
    marginTop: theme.spacing.md,
  },
  submitAnotherText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
  },
});
