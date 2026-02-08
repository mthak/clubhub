import type { Event } from '../types';

export type RootStackParamList = {
  MainTabs: undefined;
  EventDetail: { eventId: string };
  ClubDetail: { clubId: string };
  NewsDetail: { newsId: string };
  Leaderboard: undefined;
  Feedback: undefined;
  Sponsorship: undefined;
  InterCollege: undefined;
  Resources: undefined;
  Challenges: undefined;
  ClubsShowcase: undefined;
  Polls: undefined;
  UserContent: undefined;
  Merchandise: undefined;
  Referral: undefined;
};

export type MainTabParamList = {
  Home: undefined;
  Calendar: undefined;
  Clubs: undefined;
  News: undefined;
  Profile: undefined;
};
