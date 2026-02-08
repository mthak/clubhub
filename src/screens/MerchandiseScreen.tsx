import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockMerchandise } from '../data/mockData';

const categoryLabels: Record<string, string> = {
  apparel: 'Apparel',
  accessories: 'Accessories',
  event: 'Event',
  club: 'Club',
};

export function MerchandiseScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const handlePurchase = (item: typeof mockMerchandise[0]) => {
    alert(`"${item.name}" - Add to cart / Checkout flow would open here. Connect payment gateway for purchases.`);
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>App Merchandise</Text>
        <Text style={styles.subtitle}>Branded merchandise for clubs and events</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="shirt" size={32} color={theme.colors.secondary.main} />
        <Text style={styles.infoText}>Show your support! Purchase official ClubHub and club-branded merchandise.</Text>
      </View>

      {mockMerchandise.map((item) => (
        <View key={item.id} style={styles.card}>
          <View style={styles.iconContainer}>
            <Ionicons name="shirt" size={40} color={theme.colors.secondary.main} />
          </View>
          <View style={styles.content}>
            <View style={styles.badge}>
              <Text style={styles.badgeText}>{categoryLabels[item.category] || item.category}</Text>
            </View>
            <Text style={styles.name}>{item.name}</Text>
            <Text style={styles.description}>{item.description}</Text>
            <View style={styles.footer}>
              <Text style={styles.price}>${item.price.toFixed(2)}</Text>
              <TouchableOpacity style={styles.buyBtn} onPress={() => handlePurchase(item)}>
                <Text style={styles.buyBtnText}>Buy</Text>
                <Ionicons name="cart" size={18} color={theme.colors.neutral.white} />
              </TouchableOpacity>
            </View>
          </View>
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
    flexDirection: 'row',
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.md,
    shadowColor: '#000', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.05, shadowRadius: 4, elevation: 2,
  },
  iconContainer: { width: 72, height: 72, borderRadius: theme.borderRadius.md, backgroundColor: `${theme.colors.secondary.main}15`, justifyContent: 'center', alignItems: 'center', marginRight: theme.spacing.md },
  content: { flex: 1 },
  badge: { alignSelf: 'flex-start', backgroundColor: theme.colors.secondary.main, paddingHorizontal: theme.spacing.sm, paddingVertical: 2, borderRadius: theme.borderRadius.sm, marginBottom: 4 },
  badgeText: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.white, fontWeight: theme.typography.weights.semibold },
  name: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: 4 },
  description: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary, marginBottom: theme.spacing.sm },
  footer: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.bold, color: theme.colors.primary.main },
  buyBtn: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.xs, backgroundColor: theme.colors.primary.main, paddingHorizontal: theme.spacing.md, paddingVertical: theme.spacing.sm, borderRadius: theme.borderRadius.sm },
  buyBtnText: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.white },
});
