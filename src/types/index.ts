// Core data types for ClubHub

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  collegeId: string;
  collegeName: string;
  interests: string[];
  achievements: Achievement[];
  badges: Badge[];
  points: number;
  referralCode?: string;
  referredCount?: number;
  createdAt: string;
}

// Challenges & Quests
export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'weekly' | 'monthly';
  pointsReward: number;
  progress: number;
  target: number;
  unit: string;
  endDate: string;
  clubCategory?: string;
  isCompleted?: boolean;
}

// Community - Clubs Showcase
export interface ClubShowcase {
  id: string;
  clubId: string;
  clubName: string;
  month: string;
  year: string;
  title: string;
  highlights: string[];
  achievements: string[];
  imageUrl?: string;
  publishedAt: string;
}

// Interactive Polls
export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  type: 'event_vote' | 'suggestion' | 'general';
  eventId?: string;
  endDate: string;
  hasVoted?: boolean;
  totalVotes: number;
}

// User-Generated Content (photos, summaries for points)
export interface UserContent {
  id: string;
  userId: string;
  userName: string;
  type: 'photo' | 'summary';
  eventId?: string;
  clubId?: string;
  title: string;
  content: string;
  imageUrl?: string;
  pointsEarned: number;
  createdAt: string;
}

// Merchandise
export interface MerchandiseItem {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl?: string;
  clubId?: string;
  eventId?: string;
  category: 'apparel' | 'accessories' | 'event' | 'club';
}

// Sponsorship - Promotional Packages for Clubs
export interface PromotionalPackage {
  id: string;
  name: string;
  description: string;
  price: number;
  features: string[];
  duration: string;
  boostLevel: 'standard' | 'premium' | 'featured';
}

// Referral
export interface ReferralReward {
  referredCount: number;
  pointsReward: number;
}

// Seasonal theme
export type Season = 'default' | 'spring' | 'summer' | 'fall' | 'winter';

export interface Club {
  id: string;
  name: string;
  description: string;
  imageUrl?: string;
  category: string;
  collegeId: string;
  memberCount: number;
  upcomingEvents: number;
  isInterCollege?: boolean;
}

export interface Event {
  id: string;
  title: string;
  description: string;
  clubId: string;
  clubName: string;
  startDate: string;
  endDate: string;
  location: string;
  type: 'trial' | 'activity' | 'tournament' | 'workshop' | 'meeting' | 'other';
  signUpDeadline?: string;
  maxParticipants?: number;
  isInterCollege?: boolean;
  imageUrl?: string;
}

export interface NewsPost {
  id: string;
  clubId: string;
  clubName: string;
  title: string;
  content: string;
  imageUrl?: string;
  author: string;
  publishedAt: string;
  likes: number;
  comments: Comment[];
}

export interface Comment {
  id: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: string;
}

export interface Badge {
  id: string;
  name: string;
  description: string;
  icon: string;
  earnedAt?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  points: number;
  earnedAt?: string;
}

export interface Feedback {
  id: string;
  userId: string;
  type: 'event' | 'suggestion' | 'general';
  eventId?: string;
  content: string;
  rating?: number;
  createdAt: string;
  status: 'pending' | 'reviewed';
}

export interface Sponsor {
  id: string;
  name: string;
  logoUrl?: string;
  description: string;
  benefits: string[];
  applicationUrl?: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'tutorial' | 'guide' | 'article';
  clubCategory?: string;
  url?: string;
  content?: string;
  createdAt: string;
}

export interface Tournament {
  id: string;
  name: string;
  description: string;
  participatingColleges: string[];
  startDate: string;
  endDate: string;
  status: 'upcoming' | 'ongoing' | 'completed';
}
