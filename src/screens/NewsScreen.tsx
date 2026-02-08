import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Screen } from '../components/Screen';
import { NewsCard } from '../components/NewsCard';
import { theme } from '../theme';
import { mockNews } from '../data/mockData';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../navigation/types';

type NewsProps = BottomTabScreenProps<MainTabParamList, 'News'>;

export function NewsScreen({ navigation }: NewsProps) {
  const rootNav = navigation.getParent();
  const navigateToNews = (newsId: string) => {
    rootNav?.navigate('NewsDetail', { newsId });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>News & Updates</Text>
          <Text style={styles.subtitle}>Latest from clubs and campus</Text>
        </View>
      </View>

      {mockNews.map((post) => (
        <NewsCard
          key={post.id}
          post={post}
          onPress={() => navigateToNews(post.id)}
        />
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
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
});
