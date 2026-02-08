import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { theme } from '../theme';
import type { NewsPost } from '../types';

interface NewsCardProps {
  post: NewsPost;
  onPress: () => void;
}

export function NewsCard({ post, onPress }: NewsCardProps) {
  const publishedDate = new Date(post.publishedAt);

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7} accessibilityRole="button" accessibilityLabel={`${post.title} by ${post.clubName}`}>
      <Text style={styles.club}>{post.clubName}</Text>
      <Text style={styles.title} numberOfLines={2}>{post.title}</Text>
      <Text style={styles.content} numberOfLines={3}>{post.content}</Text>
      <View style={styles.footer}>
        <Text style={styles.date}>{publishedDate.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
        <View style={styles.actions}>
          <View style={styles.action}>
            <Ionicons name="heart-outline" size={16} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.actionText}>{post.likes}</Text>
          </View>
          <View style={styles.action}>
            <Ionicons name="chatbubble-outline" size={16} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.actionText}>{post.comments?.length || 0}</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  club: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
    marginBottom: 4,
  },
  title: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.xs,
  },
  content: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 20,
    marginBottom: theme.spacing.sm,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.tertiary,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.md,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.secondary,
  },
});
