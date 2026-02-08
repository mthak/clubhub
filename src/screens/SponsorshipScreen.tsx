import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockSponsors, mockPromotionalPackages } from '../data/mockData';

export function SponsorshipScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const handleApply = (sponsor: typeof mockSponsors[0]) => {
    if (sponsor.applicationUrl) {
      Linking.openURL(sponsor.applicationUrl);
    } else {
      alert('Apply through your club admin. Contact your club coordinator for sponsorship applications.');
    }
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>
      <View style={styles.header}>
        <Text style={styles.title}>Sponsorship & Partnerships</Text>
        <Text style={styles.subtitle}>Sponsors, promotional packages, and partnership opportunities for clubs.</Text>
      </View>

      <View style={styles.infoCard}>
        <Ionicons name="information-circle" size={32} color={theme.colors.primary.main} />
        <Text style={styles.infoText}>
          Clubs can apply for funding, equipment, or partnership benefits. Check each sponsor's application process below.
        </Text>
      </View>

      {mockSponsors.map((sponsor) => (
        <View key={sponsor.id} style={styles.card}>
          <View style={styles.cardHeader}>
            <View style={styles.sponsorIcon}>
              <Ionicons name="business" size={28} color={theme.colors.primary.main} />
            </View>
            <Text style={styles.sponsorName}>{sponsor.name}</Text>
          </View>
          <Text style={styles.description}>{sponsor.description}</Text>
          <Text style={styles.benefitsTitle}>Benefits:</Text>
          {sponsor.benefits.map((benefit, i) => (
            <View key={i} style={styles.benefitRow}>
              <Ionicons name="checkmark-circle" size={18} color={theme.colors.accent.success} />
              <Text style={styles.benefitText}>{benefit}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.applyBtn} onPress={() => handleApply(sponsor)}>
            <Text style={styles.applyBtnText}>Apply for Sponsorship</Text>
            <Ionicons name="open-outline" size={18} color={theme.colors.neutral.white} />
          </TouchableOpacity>
        </View>
      ))}

      <Text style={styles.sectionTitle}>Promotional packages for clubs</Text>
      <Text style={styles.sectionSubtitle}>Promote your events for a fee and boost visibility</Text>
      {mockPromotionalPackages.map((pkg) => (
        <View key={pkg.id} style={styles.packageCard}>
          <View style={styles.packageHeader}>
            <Text style={styles.packageName}>{pkg.name}</Text>
            <Text style={styles.packagePrice}>${pkg.price}</Text>
          </View>
          <Text style={styles.packageDesc}>{pkg.description}</Text>
          <Text style={styles.packageDuration}>{pkg.duration}</Text>
          {pkg.features.map((f, i) => (
            <View key={i} style={styles.benefitRow}>
              <Ionicons name="star" size={18} color={theme.colors.accent.warning} />
              <Text style={styles.benefitText}>{f}</Text>
            </View>
          ))}
          <TouchableOpacity style={styles.purchaseBtn} onPress={() => alert(`Purchase ${pkg.name} - Connect payment gateway`)}>
            <Text style={styles.purchaseBtnText}>Get {pkg.name}</Text>
          </TouchableOpacity>
        </View>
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
  infoCard: {
    flexDirection: 'row',
    backgroundColor: `${theme.colors.primary.main}15`,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
    gap: theme.spacing.md,
    alignItems: 'center',
  },
  infoText: {
    flex: 1,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 20,
  },
  card: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
  },
  sponsorIcon: {
    width: 48,
    height: 48,
    borderRadius: theme.borderRadius.md,
    backgroundColor: `${theme.colors.primary.main}15`,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sponsorName: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
  },
  description: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    lineHeight: 22,
    marginBottom: theme.spacing.md,
  },
  benefitsTitle: {
    fontSize: theme.typography.sizes.sm,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.sm,
  },
  benefitRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: theme.spacing.sm,
    marginBottom: 4,
  },
  benefitText: {
    flex: 1,
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
  },
  applyBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: theme.spacing.sm,
    backgroundColor: theme.colors.primary.main,
    padding: theme.spacing.md,
    borderRadius: theme.borderRadius.md,
    marginTop: theme.spacing.md,
  },
  applyBtnText: {
    fontSize: theme.typography.sizes.md,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.white,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.xl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
    marginTop: theme.spacing.xl,
    marginBottom: theme.spacing.xs,
  },
  sectionSubtitle: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.neutral.text.secondary,
    marginBottom: theme.spacing.lg,
  },
  packageCard: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 2,
    borderColor: theme.colors.primary.main,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  packageHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm },
  packageName: { fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.bold, color: theme.colors.primary.main },
  packagePrice: { fontSize: theme.typography.sizes.xl, fontWeight: theme.typography.weights.bold, color: theme.colors.neutral.text.primary },
  packageDesc: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary, marginBottom: 4 },
  packageDuration: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.tertiary, marginBottom: theme.spacing.sm },
  purchaseBtn: { backgroundColor: theme.colors.secondary.main, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, alignItems: 'center', marginTop: theme.spacing.md },
  purchaseBtnText: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.white },
});
