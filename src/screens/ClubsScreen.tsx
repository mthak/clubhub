import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { ClubCard } from '../components/ClubCard';
import { theme } from '../theme';
import { mockClubs } from '../data/mockData';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../navigation/types';

type ClubsProps = BottomTabScreenProps<MainTabParamList, 'Clubs'>;

export function ClubsScreen({ navigation }: ClubsProps) {
  const [search, setSearch] = useState('');

  const filteredClubs = mockClubs.filter(
    (club) =>
      club.name.toLowerCase().includes(search.toLowerCase()) ||
      club.category.toLowerCase().includes(search.toLowerCase())
  );

  const rootNav = navigation.getParent();
  const navigateToClub = (clubId: string) => {
    rootNav?.navigate('ClubDetail', { clubId });
  };

  return (
    <Screen>
      <Text style={styles.title}>Clubs & Activities</Text>
      <Text style={styles.subtitle}>Discover and join clubs on campus</Text>

      <View style={styles.searchBox}>
        <Ionicons name="search" size={20} color={theme.colors.neutral.text.tertiary} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search clubs..."
          placeholderTextColor={theme.colors.neutral.text.tertiary}
          value={search}
          onChangeText={setSearch}
          accessibilityLabel="Search clubs"
        />
      </View>

      <View style={styles.clubList}>
        {filteredClubs.map((club) => (
          <ClubCard key={club.id} club={club} onPress={() => navigateToClub(club.id)} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginBottom: 4,
  },
  subtitle: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    marginBottom: theme.spacing.lg,
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.md,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.sm,
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.primary,
    paddingVertical: theme.spacing.sm,
  },
  clubList: {
    flex: 1,
  },
});
