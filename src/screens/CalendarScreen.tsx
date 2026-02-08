import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Linking } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CalendarPicker from 'react-native-calendar-picker';
import { Screen } from '../components/Screen';
import { EventCard } from '../components/EventCard';
import { theme } from '../theme';
import { mockEvents } from '../data/mockData';
import type { BottomTabScreenProps } from '@react-navigation/bottom-tabs';
import type { MainTabParamList } from '../navigation/types';

type CalendarProps = BottomTabScreenProps<MainTabParamList, 'Calendar'>;

export function CalendarScreen({ navigation }: CalendarProps) {
  const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

  const getEventsForDate = (date: Date) => {
    return mockEvents.filter((event) => {
      const eventDate = new Date(event.startDate);
      return eventDate.toDateString() === date.toDateString();
    });
  };

  const displayEvents = selectedDate ? getEventsForDate(selectedDate) : mockEvents;

  const handleSyncCalendar = async () => {
    // Google Calendar / iCal sync - opens system calendar or web
    const icalUrl = 'https://calendar.google.com/calendar/render?cid=clubhub';
    try {
      const canOpen = await Linking.canOpenURL(icalUrl);
      if (canOpen) {
        await Linking.openURL('https://calendar.google.com/');
      }
    } catch (e) {
      // Fallback: show instructions
      alert('To sync with Google Calendar, visit calendar.google.com and add ClubHub events.');
    }
  };

  const rootNav = navigation.getParent();
  const navigateToEvent = (eventId: string) => {
    rootNav?.navigate('EventDetail', { eventId });
  };

  return (
    <Screen>
      <View style={styles.header}>
        <Text style={styles.title}>Event Calendar</Text>
        <TouchableOpacity
          style={styles.syncBtn}
          onPress={handleSyncCalendar}
          accessibilityRole="button"
          accessibilityLabel="Sync with calendar"
        >
          <Ionicons name="sync" size={22} color={theme.colors.primary.main} />
          <Text style={styles.syncText}>Sync</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.calendarContainer}>
        <CalendarPicker
          onDateChange={(date: Date) => setSelectedDate(date)}
          selectedStartDate={selectedDate}
          selectedDayColor={theme.colors.primary.main}
          selectedDayTextColor={theme.colors.neutral.white}
          todayTextStyle={styles.todayText}
        />
      </View>

      <View style={styles.eventsSection}>
        <Text style={styles.sectionTitle}>
          {selectedDate
            ? `Events on ${selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}`
            : 'All Upcoming Events'}
        </Text>
        {displayEvents.length > 0 ? (
          displayEvents.map((event) => (
            <EventCard key={event.id} event={event} onPress={() => navigateToEvent(event.id)} />
          ))
        ) : (
          <View style={styles.emptyState}>
            <Ionicons name="calendar-outline" size={48} color={theme.colors.neutral.text.tertiary} />
            <Text style={styles.emptyText}>No events on this date</Text>
          </View>
        )}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  title: {
    fontSize: theme.typography.sizes.xxl,
    fontWeight: theme.typography.weights.bold,
    color: theme.colors.neutral.text.primary,
  },
  syncBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: theme.spacing.sm,
    backgroundColor: `${theme.colors.primary.main}15`,
    borderRadius: theme.borderRadius.sm,
  },
  syncText: {
    fontSize: theme.typography.sizes.sm,
    color: theme.colors.primary.main,
    fontWeight: theme.typography.weights.medium,
  },
  calendarContainer: {
    backgroundColor: theme.colors.neutral.surface,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  todayText: {
    color: theme.colors.neutral.white,
  },
  eventsSection: {
    marginTop: theme.spacing.sm,
  },
  sectionTitle: {
    fontSize: theme.typography.sizes.lg,
    fontWeight: theme.typography.weights.semibold,
    color: theme.colors.neutral.text.primary,
    marginBottom: theme.spacing.md,
  },
  emptyState: {
    alignItems: 'center',
    padding: theme.spacing.xl,
  },
  emptyText: {
    fontSize: theme.typography.sizes.md,
    color: theme.colors.neutral.text.secondary,
    marginTop: theme.spacing.sm,
  },
});
