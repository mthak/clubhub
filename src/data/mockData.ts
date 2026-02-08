import type { Event, Club, NewsPost, User, Badge, Sponsor, Resource, Tournament, Challenge, ClubShowcase, Poll, MerchandiseItem, PromotionalPackage, UserContent, ReferralReward } from '../types';

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Basketball Trials',
    description: 'Join us for the basketball team trials. All skill levels welcome!',
    clubId: 'c1',
    clubName: 'Sports Club',
    startDate: '2025-02-15T14:00:00',
    endDate: '2025-02-15T17:00:00',
    location: 'Main Gym',
    type: 'trial',
    signUpDeadline: '2025-02-14T23:59:59',
    maxParticipants: 30,
    imageUrl: undefined,
  },
  {
    id: '2',
    title: 'Photography Workshop',
    description: 'Learn basics of portrait photography with professional equipment.',
    clubId: 'c2',
    clubName: 'Photography Club',
    startDate: '2025-02-18T10:00:00',
    endDate: '2025-02-18T12:00:00',
    location: 'Arts Building Room 101',
    type: 'workshop',
    signUpDeadline: '2025-02-17T23:59:59',
    maxParticipants: 20,
  },
  {
    id: '3',
    title: 'Inter-College Debate Tournament',
    description: 'Annual debate championship with 8 participating colleges.',
    clubId: 'c3',
    clubName: 'Debate Society',
    startDate: '2025-02-25T09:00:00',
    endDate: '2025-02-26T18:00:00',
    location: 'Conference Hall',
    type: 'tournament',
    isInterCollege: true,
    signUpDeadline: '2025-02-20T23:59:59',
  },
  {
    id: '4',
    title: 'Music Club Weekly Jam',
    description: 'Open mic and jam session. Bring your instruments!',
    clubId: 'c4',
    clubName: 'Music Club',
    startDate: '2025-02-12T18:00:00',
    endDate: '2025-02-12T20:00:00',
    location: 'Student Center',
    type: 'activity',
  },
];

export const mockClubs: Club[] = [
  { id: 'c1', name: 'Sports Club', description: 'All sports activities', category: 'Sports', collegeId: 'col1', memberCount: 150, upcomingEvents: 5 },
  { id: 'c2', name: 'Photography Club', description: 'Capture moments', category: 'Arts', collegeId: 'col1', memberCount: 45, upcomingEvents: 3 },
  { id: 'c3', name: 'Debate Society', description: 'Public speaking & debate', category: 'Academic', collegeId: 'col1', memberCount: 80, upcomingEvents: 2, isInterCollege: true },
  { id: 'c4', name: 'Music Club', description: 'Music lovers unite', category: 'Arts', collegeId: 'col1', memberCount: 120, upcomingEvents: 8 },
  { id: 'c5', name: 'Tech Club', description: 'Coding & innovation', category: 'Technical', collegeId: 'col1', memberCount: 200, upcomingEvents: 4 },
];

export const mockNews: NewsPost[] = [
  {
    id: 'n1',
    clubId: 'c1',
    clubName: 'Sports Club',
    title: 'Basketball Team Wins Regional Championship!',
    content: 'Our basketball team secured first place at the regional championship. Congratulations to all players!',
    author: 'Sports Club Admin',
    publishedAt: '2025-02-10T10:00:00',
    likes: 89,
    comments: [],
  },
  {
    id: 'n2',
    clubId: 'c3',
    clubName: 'Debate Society',
    title: 'Inter-College Debate Tournament Registration Open',
    content: 'Register now for our annual debate tournament. 8 colleges will participate. Sign up before Feb 20!',
    author: 'Debate Society',
    publishedAt: '2025-02-08T14:00:00',
    likes: 45,
    comments: [],
  },
];

export const mockBadges: Badge[] = [
  { id: 'b1', name: 'First Event', description: 'Attended your first club event', icon: 'star' },
  { id: 'b2', name: 'Active Member', description: '5 events in a month', icon: 'fire' },
  { id: 'b3', name: 'Champion', description: 'Won a tournament', icon: 'trophy' },
  { id: 'b4', name: 'Team Player', description: 'Participated in inter-college event', icon: 'people' },
];

export const mockSponsors: Sponsor[] = [
  {
    id: 's1',
    name: 'Campus Sports Gear',
    description: 'Leading sports equipment supplier',
    benefits: ['Equipment sponsorship', 'Discount vouchers', 'Event funding'],
    applicationUrl: 'https://example.com/apply',
  },
  {
    id: 's2',
    name: 'Tech Innovations Inc',
    description: 'Supporting student tech initiatives',
    benefits: ['Workshop funding', 'Prize money', 'Mentorship'],
    applicationUrl: 'https://example.com/tech-apply',
  },
];

export const mockResources: Resource[] = [
  { id: 'r1', title: 'Getting Started with Photography', description: 'Basics for beginners', type: 'tutorial', clubCategory: 'Arts', createdAt: '2025-02-01' },
  { id: 'r2', title: 'Debate Preparation Guide', description: 'Tips for debate competitions', type: 'guide', clubCategory: 'Academic', createdAt: '2025-02-05' },
  { id: 'r3', title: 'Sports Nutrition for Athletes', description: 'Optimize your performance', type: 'article', clubCategory: 'Sports', createdAt: '2025-02-03' },
];

export const mockTournaments: Tournament[] = [
  {
    id: 't1',
    name: 'Inter-College Debate Championship',
    participatingColleges: ['College A', 'College B', 'College C', 'College D'],
    startDate: '2025-02-25',
    endDate: '2025-02-26',
    description: 'Annual debate tournament',
    status: 'upcoming',
  },
];

// Challenges & Quests
export const mockChallenges: Challenge[] = [
  { id: 'ch1', title: 'Event Explorer', description: 'Attend 3 club events this week', type: 'weekly', pointsReward: 100, progress: 2, target: 3, unit: 'events', endDate: '2025-02-14', isCompleted: false },
  { id: 'ch2', title: 'Social Butterfly', description: 'Join 2 new clubs this month', type: 'monthly', pointsReward: 150, progress: 1, target: 2, unit: 'clubs', endDate: '2025-02-28', isCompleted: false },
  { id: 'ch3', title: 'Championship Spirit', description: 'Participate in an inter-college event', type: 'monthly', pointsReward: 200, progress: 0, target: 1, unit: 'event', endDate: '2025-02-28', clubCategory: 'Sports', isCompleted: false },
];

// Clubs Showcase - Monthly features
export const mockClubShowcases: ClubShowcase[] = [
  { id: 'cs1', clubId: 'c1', clubName: 'Sports Club', month: 'January', year: '2025', title: 'Club of the Month', highlights: ['Regional Basketball Champions', '150 active members'], achievements: ['Won regional championship', 'Hosted 5 successful events'], publishedAt: '2025-01-15' },
  { id: 'cs2', clubId: 'c3', clubName: 'Debate Society', month: 'February', year: '2025', title: 'Rising Stars', highlights: ['Inter-college tournament hosts', '80 members'], achievements: ['Organizing annual debate championship', '3 debate workshops'], publishedAt: '2025-02-01' },
];

// Interactive Polls
export const mockPolls: Poll[] = [
  { id: 'p1', question: 'What event should we host next?', options: [{ id: 'o1', text: 'Photography exhibition', votes: 45 }, { id: 'o2', text: 'Coding hackathon', votes: 78 }, { id: 'o3', text: 'Music festival', votes: 62 }], type: 'suggestion', endDate: '2025-02-20', totalVotes: 185, hasVoted: false },
  { id: 'p2', question: 'Preferred time for weekly jams?', options: [{ id: 'o4', text: 'Wednesday 6 PM', votes: 34 }, { id: 'o5', text: 'Friday 7 PM', votes: 89 }, { id: 'o6', text: 'Saturday 2 PM', votes: 42 }], type: 'event_vote', eventId: '4', endDate: '2025-02-15', totalVotes: 165, hasVoted: true },
];

// User-Generated Content (photos & summaries for points)
export const mockUserContent: UserContent[] = [
  { id: 'uc1', userId: 'u1', userName: 'Alex Student', type: 'photo', eventId: '1', clubId: 'c1', title: 'Basketball trials highlights', content: 'Amazing energy at the trials!', pointsEarned: 25, createdAt: '2025-02-10' },
  { id: 'uc2', userId: 'u2', userName: 'Jordan Active', type: 'summary', eventId: '2', clubId: 'c2', title: 'Photography workshop recap', content: 'Learned portrait techniques and lighting. Great workshop!', pointsEarned: 50, createdAt: '2025-02-08' },
];

// Merchandise
export const mockMerchandise: MerchandiseItem[] = [
  { id: 'm1', name: 'ClubHub Hoodie', description: 'Official branded hoodie', price: 29.99, category: 'apparel' },
  { id: 'm2', name: 'Sports Club Cap', description: 'Limited edition sports club cap', price: 14.99, clubId: 'c1', category: 'club' },
  { id: 'm3', name: 'Debate Championship T-Shirt', description: 'Commemorative tournament tee', price: 19.99, eventId: '3', category: 'event' },
];

// Promotional Packages for Clubs
export const mockPromotionalPackages: PromotionalPackage[] = [
  { id: 'pp1', name: 'Standard Boost', description: 'Event featured in app feed for 3 days', price: 49, features: ['3-day featured placement', 'Push notification mention'], duration: '3 days', boostLevel: 'standard' },
  { id: 'pp2', name: 'Premium Spotlight', description: 'Full promotional package', price: 99, features: ['7-day featured placement', 'Homepage banner', 'Push notification', 'News feed highlight'], duration: '7 days', boostLevel: 'premium' },
  { id: 'pp3', name: 'Featured Club', description: 'Maximum visibility', price: 199, features: ['14-day featured placement', 'Club of the Week', 'Homepage hero', 'Email blast to all users'], duration: '14 days', boostLevel: 'featured' },
];

// Referral rewards
export const referralRewards: ReferralReward[] = [
  { referredCount: 1, pointsReward: 50 },
  { referredCount: 5, pointsReward: 300 },
  { referredCount: 10, pointsReward: 750 },
];

export const mockUser: User = {
  id: 'u1',
  name: 'Alex Student',
  email: 'alex@college.edu',
  collegeId: 'col1',
  collegeName: 'Sample College',
  interests: ['Sports', 'Photography'],
  achievements: [],
  badges: [mockBadges[0], mockBadges[1]],
  points: 450,
  referralCode: 'ALEX2025',
  referredCount: 3,
  createdAt: '2025-01-01',
};
