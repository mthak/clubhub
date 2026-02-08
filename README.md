# ClubHub – College Club Activities App

A mobile app for college club activities, events, trials, tournaments, and community engagement. Built with **Expo** and **React Native**.

## Features

### Event Calendar
- Centralized calendar of all upcoming events, trials, and club activities
- Sync options with Google Calendar, iCal (via Add to Calendar)
- Date-based event filtering

### User Profiles
- Track participation, achievements (badges), and interests
- Points-based gamification system

### Notification System
- Push notification service setup for event reminders, sign-up deadlines, and updates
- Configure in `src/services/notifications.ts`

### Club Blogs / News Feed
- News and updates from clubs
- Likes and comments (UI ready)

### Social Features
- Share events and news to social media (via native Share)
- Community engagement through comments and likes

### Gamification
- **Leaderboards** – participation and achievements
- **Badges** – rewards for milestones (e.g. First Event, Active Member)
- **Points** – earned by attending events and activities
- **Achievable milestones** – encourage club involvement

### Feedback & Suggestions
- Submit feedback on events
- Suggest new activities
- Rating support for event feedback

### Sponsorship & Partnership
- Sponsor information
- Application links for clubs
- Benefits overview

### Inter-College Collaboration
- Tournaments across colleges
- Joint events and collaborations
- Multi-college event listing

### Resource Library
- Tutorials, guides, and articles
- Filter by club category
- Search support

### Challenges & Quests
- Weekly and monthly challenges
- Progress tracking and point rewards
- College activity–related tasks

### Community Features
- **Clubs Showcase** – Monthly features on clubs' achievements and activities
- **Interactive Polls** – Vote on upcoming events or suggest new ideas
- **User-Generated Content** – Share photos and summaries for points (25 pts photo, 50 pts summary)

### Merchandising
- App merchandise store
- Branded merchandise for clubs and events
- Categories: apparel, accessories, event, club

### Sponsorship Packages
- Promotional packages for clubs
- Standard, Premium, and Featured tiers
- Promote events for a fee to boost visibility

### User Engagement
- **Referral Program** – Earn rewards (50–750+ pts) for inviting friends
- **Seasonal Themes** – Seasonal accents (spring, summer, fall, winter)
- **Inter-College Events** – Tournaments and collaborations

## Design

- **User-Friendly** – Clean, intuitive layout and navigation
- **Accessible** – Accessibility labels, readable typography, good contrast
- **Community-Focused** – Engagement through likes, comments, sharing

## Getting Started

```bash
# Install dependencies (already done)
npm install

# Start the development server
npm start

# Run on iOS
npm run ios

# Run on Android
npm run android

# Run on web
npm run web
```

## Project Structure

```
clubhub/
├── App.tsx                 # App entry
├── src/
│   ├── components/         # Reusable UI components
│   ├── screens/            # App screens
│   ├── navigation/         # Navigation config
│   ├── theme/              # Colors, typography
│   ├── types/              # TypeScript types
│   ├── data/               # Mock data (replace with API)
│   └── services/           # Notification, etc.
```

## Next Steps

1. **Backend** – Connect to Firebase, Supabase, or your API for real data
2. **Authentication** – Add sign-in (e.g. Firebase Auth)
3. **Push Notifications** – Configure EAS Project ID and FCM/APNs
4. **Calendar Sync** – Add Google Calendar API or iCal export
5. **Social Login** – OAuth for Google, Facebook, etc.
6. **Campus Ambassador Program** – Admin/ambassador roles and tools

## Marketing Ideas

- **Campus Ambassadors** – Recruit students to promote the app
- **Launch Event** – Host a showcase where clubs present activities
- **Unique Selling Points**
  - Inclusive – All clubs represented, regardless of size
  - Real-time updates – Event changes and emergency announcements
