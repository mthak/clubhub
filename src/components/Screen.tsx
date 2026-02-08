import React from 'react';
import { View, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { theme } from '../theme';

interface ScreenProps {
  children: React.ReactNode;
  scrollable?: boolean;
  noPadding?: boolean;
}

export function Screen({ children, scrollable = true, noPadding = false }: ScreenProps) {
  const insets = useSafeAreaInsets();

  const content = (
    <View style={[styles.content, !noPadding && styles.padding, { paddingTop: insets.top + theme.spacing.md }]}>
      {children}
    </View>
  );

  if (scrollable) {
    return (
      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        accessibilityRole="none"
      >
        {content}
      </ScrollView>
    );
  }

  return <View style={styles.container}>{content}</View>;
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.neutral.background,
  },
  scrollContent: {
    flexGrow: 1,
    paddingBottom: theme.spacing.xxl,
  },
  content: {
    flex: 1,
  },
  padding: {
    paddingHorizontal: theme.spacing.md,
  },
});
