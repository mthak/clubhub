import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';

import { HomeScreen } from '../screens/HomeScreen';
import { CalendarScreen } from '../screens/CalendarScreen';
import { ClubsScreen } from '../screens/ClubsScreen';
import { NewsScreen } from '../screens/NewsScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { EventDetailScreen } from '../screens/EventDetailScreen';
import { ClubDetailScreen } from '../screens/ClubDetailScreen';
import { NewsDetailScreen } from '../screens/NewsDetailScreen';
import { LeaderboardScreen } from '../screens/LeaderboardScreen';
import { FeedbackScreen } from '../screens/FeedbackScreen';
import { SponsorshipScreen } from '../screens/SponsorshipScreen';
import { InterCollegeScreen } from '../screens/InterCollegeScreen';
import { ResourcesScreen } from '../screens/ResourcesScreen';
import { ChallengesScreen } from '../screens/ChallengesScreen';
import { ClubsShowcaseScreen } from '../screens/ClubsShowcaseScreen';
import { PollsScreen } from '../screens/PollsScreen';
import { UserContentScreen } from '../screens/UserContentScreen';
import { MerchandiseScreen } from '../screens/MerchandiseScreen';
import { ReferralScreen } from '../screens/ReferralScreen';
import { SeasonalThemeProvider } from '../context/SeasonalThemeContext';

import type { RootStackParamList, MainTabParamList } from './types';
import { theme } from '../theme';

const Stack = createNativeStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<MainTabParamList>();

function MainTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        tabBarIcon: ({ focused, color, size }) => {
          const icons: Record<string, string> = {
            Home: focused ? 'home' : 'home-outline',
            Calendar: focused ? 'calendar' : 'calendar-outline',
            Clubs: focused ? 'people' : 'people-outline',
            News: focused ? 'newspaper' : 'newspaper-outline',
            Profile: focused ? 'person' : 'person-outline',
          };
          return <Ionicons name={icons[route.name] as any} size={size} color={color} />;
        },
        tabBarActiveTintColor: theme.colors.primary.main,
        tabBarInactiveTintColor: theme.colors.neutral.text.tertiary,
        tabBarStyle: {
          backgroundColor: theme.colors.neutral.surface,
          borderTopColor: theme.colors.neutral.border,
        },
        tabBarLabelStyle: {
          fontSize: 12,
          fontWeight: '500',
        },
        headerShown: false,
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Home' }} />
      <Tab.Screen name="Calendar" component={CalendarScreen} options={{ tabBarLabel: 'Calendar' }} />
      <Tab.Screen name="Clubs" component={ClubsScreen} options={{ tabBarLabel: 'Clubs' }} />
      <Tab.Screen name="News" component={NewsScreen} options={{ tabBarLabel: 'News' }} />
      <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: 'Profile' }} />
    </Tab.Navigator>
  );
}

export function AppNavigator() {
  return (
    <SeasonalThemeProvider>
      <NavigationContainer>
        <Stack.Navigator
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: theme.colors.neutral.background },
          }}
        >
          <Stack.Screen name="MainTabs" component={MainTabs} />
          <Stack.Screen name="EventDetail" component={EventDetailScreen} />
          <Stack.Screen name="ClubDetail" component={ClubDetailScreen} />
          <Stack.Screen name="NewsDetail" component={NewsDetailScreen} />
          <Stack.Screen name="Leaderboard" component={LeaderboardScreen} />
          <Stack.Screen name="Feedback" component={FeedbackScreen} />
          <Stack.Screen name="Sponsorship" component={SponsorshipScreen} />
          <Stack.Screen name="InterCollege" component={InterCollegeScreen} />
          <Stack.Screen name="Resources" component={ResourcesScreen} />
          <Stack.Screen name="Challenges" component={ChallengesScreen} />
          <Stack.Screen name="ClubsShowcase" component={ClubsShowcaseScreen} />
          <Stack.Screen name="Polls" component={PollsScreen} />
          <Stack.Screen name="UserContent" component={UserContentScreen} />
          <Stack.Screen name="Merchandise" component={MerchandiseScreen} />
          <Stack.Screen name="Referral" component={ReferralScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SeasonalThemeProvider>
  );
}
