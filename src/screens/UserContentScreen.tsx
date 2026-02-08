import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { Screen } from '../components/Screen';
import { theme } from '../theme';
import { mockUserContent, mockUser } from '../data/mockData';

const POINTS_PHOTO = 25;
const POINTS_SUMMARY = 50;

export function UserContentScreen({ navigation }: { navigation: { goBack: () => void } }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [type, setType] = useState<'photo' | 'summary'>('summary');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (!title.trim() || !content.trim()) {
      alert('Please fill in both title and content.');
      return;
    }
    setSubmitted(true);
    setTitle('');
    setContent('');
    const pts = type === 'photo' ? POINTS_PHOTO : POINTS_SUMMARY;
    alert(`Thank you! You earned ${pts} points for sharing your ${type}.`);
  };

  return (
    <Screen>
      <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backBtn} accessibilityRole="button" accessibilityLabel="Go back">
        <Ionicons name="arrow-back" size={24} color={theme.colors.neutral.text.primary} />
      </TouchableOpacity>

      <View style={styles.header}>
        <Text style={styles.title}>Share & Earn Points</Text>
        <Text style={styles.subtitle}>Share photos or summaries of events to earn points</Text>
      </View>

      <View style={styles.rewardsCard}>
        <View style={styles.reward}>
          <Ionicons name="camera" size={28} color={theme.colors.primary.main} />
          <Text style={styles.rewardPoints}>+{POINTS_PHOTO} pts</Text>
          <Text style={styles.rewardLabel}>Photo</Text>
        </View>
        <View style={styles.reward}>
          <Ionicons name="document-text" size={28} color={theme.colors.primary.main} />
          <Text style={styles.rewardPoints}>+{POINTS_SUMMARY} pts</Text>
          <Text style={styles.rewardLabel}>Summary</Text>
        </View>
      </View>

      {submitted ? (
        <View style={styles.successCard}>
          <Ionicons name="checkmark-circle" size={64} color={theme.colors.accent.success} />
          <Text style={styles.successText}>Content submitted!</Text>
          <TouchableOpacity onPress={() => setSubmitted(false)}>
            <Text style={styles.againText}>Share another</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <>
          <View style={styles.typeSelector}>
            <TouchableOpacity style={[styles.typeBtn, type === 'photo' && styles.typeBtnActive]} onPress={() => setType('photo')}>
              <Ionicons name="camera" size={20} color={type === 'photo' ? theme.colors.neutral.white : theme.colors.neutral.text.secondary} />
              <Text style={[styles.typeBtnText, type === 'photo' && styles.typeBtnTextActive]}>Photo</Text>
            </TouchableOpacity>
            <TouchableOpacity style={[styles.typeBtn, type === 'summary' && styles.typeBtnActive]} onPress={() => setType('summary')}>
              <Ionicons name="document-text" size={20} color={type === 'summary' ? theme.colors.neutral.white : theme.colors.neutral.text.secondary} />
              <Text style={[styles.typeBtnText, type === 'summary' && styles.typeBtnTextActive]}>Summary</Text>
            </TouchableOpacity>
          </View>

          <Text style={styles.label}>Title</Text>
          <TextInput style={styles.input} placeholder="Give your post a title" placeholderTextColor={theme.colors.neutral.text.tertiary} value={title} onChangeText={setTitle} />

          <Text style={styles.label}>Description / Caption</Text>
          <TextInput style={[styles.input, styles.textArea]} placeholder={type === 'photo' ? 'Describe your photo...' : 'Write your event summary...'} placeholderTextColor={theme.colors.neutral.text.tertiary} value={content} onChangeText={setContent} multiline numberOfLines={4} textAlignVertical="top" />

          <TouchableOpacity style={styles.submitBtn} onPress={handleSubmit}>
            <Text style={styles.submitBtnText}>Submit for +{type === 'photo' ? POINTS_PHOTO : POINTS_SUMMARY} points</Text>
          </TouchableOpacity>
        </>
      )}

      <Text style={styles.sectionTitle}>Recent community posts</Text>
      {mockUserContent.slice(0, 3).map((uc) => (
        <View key={uc.id} style={styles.postCard}>
          <View style={styles.postHeader}>
            <Text style={styles.postTitle}>{uc.title}</Text>
            <Text style={styles.points}>+{uc.pointsEarned} pts</Text>
          </View>
          <Text style={styles.postAuthor}>by {uc.userName}</Text>
          <Text style={styles.postContent} numberOfLines={2}>{uc.content}</Text>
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
  rewardsCard: { flexDirection: 'row', gap: theme.spacing.md, marginBottom: theme.spacing.lg },
  reward: { flex: 1, alignItems: 'center', backgroundColor: theme.colors.neutral.surface, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  rewardPoints: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.bold, color: theme.colors.accent.success, marginTop: 4 },
  rewardLabel: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.secondary },
  typeSelector: { flexDirection: 'row', gap: theme.spacing.sm, marginBottom: theme.spacing.md },
  typeBtn: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: theme.spacing.xs, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, backgroundColor: theme.colors.neutral.surface, borderWidth: 1, borderColor: theme.colors.neutral.border },
  typeBtnActive: { backgroundColor: theme.colors.primary.main, borderColor: theme.colors.primary.main },
  typeBtnText: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary },
  typeBtnTextActive: { color: theme.colors.neutral.white, fontWeight: theme.typography.weights.medium },
  label: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.medium, marginBottom: theme.spacing.xs },
  input: { backgroundColor: theme.colors.neutral.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, fontSize: theme.typography.sizes.md, color: theme.colors.neutral.text.primary, borderWidth: 1, borderColor: theme.colors.neutral.border, marginBottom: theme.spacing.md },
  textArea: { minHeight: 100 },
  submitBtn: { backgroundColor: theme.colors.primary.main, padding: theme.spacing.md, borderRadius: theme.borderRadius.md, alignItems: 'center', marginBottom: theme.spacing.xl },
  submitBtnText: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.white },
  successCard: { alignItems: 'center', padding: theme.spacing.xl, backgroundColor: `${theme.colors.accent.success}15`, borderRadius: theme.borderRadius.lg },
  successText: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.accent.success, marginTop: theme.spacing.md },
  againText: { fontSize: theme.typography.sizes.sm, color: theme.colors.primary.main, marginTop: theme.spacing.sm, fontWeight: theme.typography.weights.medium },
  sectionTitle: { fontSize: theme.typography.sizes.lg, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary, marginBottom: theme.spacing.md },
  postCard: { backgroundColor: theme.colors.neutral.surface, borderRadius: theme.borderRadius.md, padding: theme.spacing.md, marginBottom: theme.spacing.sm, shadowColor: '#000', shadowOffset: { width: 0, height: 1 }, shadowOpacity: 0.05, shadowRadius: 2, elevation: 1 },
  postHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  postTitle: { fontSize: theme.typography.sizes.md, fontWeight: theme.typography.weights.semibold, color: theme.colors.neutral.text.primary },
  points: { fontSize: theme.typography.sizes.sm, fontWeight: theme.typography.weights.bold, color: theme.colors.accent.success },
  postAuthor: { fontSize: theme.typography.sizes.xs, color: theme.colors.neutral.text.secondary, marginBottom: 4 },
  postContent: { fontSize: theme.typography.sizes.sm, color: theme.colors.neutral.text.secondary },
});
