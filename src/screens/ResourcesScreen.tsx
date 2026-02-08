import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockResources } from '../data/mockData';

const typeIcons: Record<string, string> = {
  tutorial: 'school',
  guide: 'book',
  article: 'newspaper',
};

export function ResourcesScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<string | null>(null);

  const filteredResources = mockResources.filter((r) => {
    const matchesSearch = r.title.toLowerCase().includes(search.toLowerCase()) ||
      (r.clubCategory?.toLowerCase().includes(search.toLowerCase()));
    const matchesFilter = !filter || r.clubCategory === filter || r.type === filter;
    return matchesSearch && matchesFilter;
  });

  const categories = [...new Set(mockResources.map((r) => r.clubCategory).filter(Boolean))];

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Resource Library</Text>
        <Text style={styles.subtitle}>Tutorials, guides, and articles for clubs and activities.</Text>
      </View>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={theme.colors.neutral.text.tertiary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search resources..."
          placeholderTextColor={theme.colors.neutral.text.tertiary}
          value={search}
          onChangeText={setSearch}
          accessibilityLabel="Search resources"
        />
      </View>

      {categories.length > 0 && (
        <View style={styles.filters}>
          <TouchableOpacity
            style={[styles.filterBtn, !filter && styles.filterBtnActive]}
            onPress={() => setFilter(null)}
          >
            <Text style={[styles.filterText, !filter && styles.filterTextActive]}>All</Text>
          </TouchableOpacity>
          {categories.map((cat) => (
            <TouchableOpacity
              key={cat}
              style={[styles.filterBtn, filter === cat && styles.filterBtnActive]}
              onPress={() => setFilter(cat!)}
            >
              <Text style={[styles.filterText, filter === cat && styles.filterTextActive]}>{cat}</Text>
            </TouchableOpacity>
          ))}
        </View>
      )}

      {filteredResources.map((resource) => (
        <TouchableOpacity key={resource.id} style={styles.card} activeOpacity={0.7}>
          <View style={styles.iconContainer}>
            <Ionicons
              name={typeIcons[resource.type] as any || 'document'}
              size={28}
              color={theme.colors.primary.main}
            />
          </View>
          <View style={styles.content}>
            <Text style={styles.resourceTitle} numberOfLines={2}>{resource.title}</Text>
            <Text style={styles.resourceDesc} numberOfLines={2}>{resource.description}</Text>
            <View style={styles.meta}>
              <Text style={styles.typeBadge}>{resource.type}</Text>
              {resource.clubCategory && (
                <Text style={styles.categoryText}>{resource.clubCategory}</Text>
              )}
            </View>
          </View>
          <Ionicons name="chevron-forward" size={20} color={theme.colors.neutral.text.tertiary} />
        </TouchableOpacity>
      ))}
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
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.md,
    gap: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.primary,
    paddingVertical: theme.spacing.sm,
  },
  filters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
  },
  filterBtn: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.full,
    backgroundColor: theme.colors.neutral.surface,
    borderWidth: 1,
    borderColor: theme.colors.neutral.border,
  },
  filterBtnActive: {
    backgroundColor: theme.colors.primary.main,
    borderColor: theme.colors.primary.main,
  },
  filterText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
  },
  filterTextActive: {
    color: theme.colors.neutral.white,
    fontWeight: theme.typography.weights.medium,
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.sm,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.md,
  },
  content: {
    flex: 1,
  },
  resourceTitle: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  resourceDesc: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 20,
  },
  meta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginTop: theme.spacing.xs,
  },
  typeBadge: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.primary.main,
    textTransform: 'capitalize',
    fontWeight: theme.typography.weights.medium,
  },
  categoryText: {
    fontSize: theme.typography.sizes.xs,
    color: theme.colors.neutral.text.tertiary,
  },
});
