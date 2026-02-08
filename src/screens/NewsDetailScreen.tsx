import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Share } from 'react-native';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockNews } from '../data/mockData';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../navigation/types';

type NewsDetailProps = NativeStackScreenProps<RootStackParamList, 'NewsDetail'>;

export function NewsDetailScreen({ route, navigation }: NewsDetailProps) {
  const post = mockNews.find((n) => n.id === route.params.newsId);

  if (!post) {
    return (
      <Screen>
        <Text style={styles.error}>Post not found</Text>
      </Screen>
    );
  }

  const publishedDate = new Date(post.publishedAt);

  const handleShare = async () => {
    try {
      await Share.share({
        message: `${post.title}\n\n${post.content}\n\nShared from ClubHub`,
        title: post.title,
      });
    } catch (e) {
      // User cancelled or error
    }
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <Text style={styles.club}>{post.clubName}</Text>
      <Text style={styles.title}>{post.title}</Text>
      <Text style={styles.meta}>By {post.author} • {publishedDate.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</Text>

      <Text style={styles.content}>{post.content}</Text>

      <View style={styles.footer}>
        <View style={styles.actions}>
          <View style={styles.action}>
            <Ionicons name="heart-outline" size={22} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.actionText}>{post.likes}</Text>
          </View>
          <View style={styles.action}>
            <Ionicons name="chatbubble-outline" size={22} color={theme.colors.neutral.text.secondary} />
            <Text style={styles.actionText}>{post.comments?.length || 0}</Text>
          </View>
        </View>
        <TouchableOpacity onPress={handleShare} style={styles.shareBtn}>
          <Ionicons name="share-outline" size={22} color={theme.colors.primary.main} />
          <Text style={styles.shareText}>Share</Text>
        </TouchableOpacity>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  backBtn: {
    alignSelf: 'flex-start',
    padding: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  club: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
    marginBottom: 4,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.sm,
    lineHeight: 32,
  },
  meta: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    marginBottom: theme.spacing.lg,
  },
  content: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 26,
    marginBottom: theme.spacing.xl,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: theme.colors.neutral.border,
  },
  actions: {
    flexDirection: 'row',
    gap: theme.spacing.lg,
  },
  action: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  actionText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
  },
  shareBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: theme.spacing.sm,
  },
  shareText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
  },
  error: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.accent.error,
    textAlign: 'center',
    marginTop: theme.spacing.xl,
  },
});
