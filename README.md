# Solo Leveling Workout

Train Like a Hunter - Level Up Your Fitness Journey

## Overview

Solo Leveling Workout is a gamified fitness application inspired by the popular Solo Leveling series. Transform your fitness journey into an epic adventure where you progress from E-rank to S-rank hunter status through dedicated workouts and quests.

## Features

### 🎯 Hunter Ranking System
- Progress through ranks: E → D → C → B → A → S
- Experience points (XP) system with level progression
- Daily streak tracking to maintain consistency

### 💪 Core Stats Development
- **Strength**: Build raw power through resistance training
- **Stamina**: Enhance endurance with cardiovascular exercises
- **Agility**: Improve speed and flexibility through dynamic movements
- **Intelligence**: Develop workout knowledge and planning skills

### 🏋️ Workout System
- Categorized workouts: Strength, Cardio, Agility, Flexibility
- Difficulty levels: Beginner, Intermediate, Advanced, Hunter
- Structured exercise routines with sets, reps, and rest periods
- XP rewards for completed workouts
- Stat-specific improvements based on workout type

### 📜 Quest System
- **Daily Quests**: Complete workout challenges for bonus rewards
- **Weekly Quests**: Long-term goals for substantial XP gains
- Quest requirements: Complete workouts, specific exercises, or maintain streaks

### 📊 Progress Tracking
- Visual XP bar showing progress to next level
- Comprehensive dashboard with current stats and achievements
- Workout history and completion tracking
- Rank progression visualization

## Technology Stack

- **Frontend**: React 18 with TypeScript
- **Build Tool**: Vite for fast development and building
- **Styling**: Tailwind CSS with custom animations
- **UI Components**: shadcn/ui with Radix UI primitives
- **Animations**: Framer Motion for smooth transitions
- **State Management**: React Query for efficient data handling
- **Routing**: React Router DOM for navigation
- **Forms**: React Hook Form with Zod validation

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd hunter-quest-fit

# Install dependencies
npm install

# Start the development server
npm run dev
```

The application will be available at `http://localhost:5173`

### Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Application pages/routes
├── lib/                # Utility functions and storage
├── types/              # TypeScript type definitions
├── hooks/              # Custom React hooks
└── main.tsx            # Application entry point
```

## Key Components

### Dashboard
- Overview of hunter stats and current rank
- Daily quest display
- Quick access to workouts
- XP progression visualization

### Workout System
- Browse workouts by category and difficulty
- Detailed exercise instructions
- Real-time workout session tracking
- Automatic stat calculation upon completion

### Quest Management
- Daily and weekly quest tracking
- Progress indicators
- Reward claims
- Quest history

### Profile
- Hunter statistics overview
- Achievement showcase
- Workout history
- Rank progression timeline

## Data Persistence

The application uses local storage to persist:
- User profile and stats
- Workout completion history
- Quest progress and rewards
- Achievement unlocks

## Customization

### Styling
The application uses Tailwind CSS with a custom dark theme and glassmorphism effects. Key styling features:
- Gradient backgrounds with glow effects
- Glass-morphism cards with backdrop blur
- Smooth animations and transitions
- Responsive design for all screen sizes

### Theming
- Built-in dark theme optimized for fitness apps
- Custom color palette reflecting hunter ranks
- Typography using Bebas Neue and Orbitron fonts

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is inspired by the Solo Leveling series and is created for fitness enthusiasts who enjoy gamification.

## Acknowledgments
- Inspired by the Solo Leveling series by Chugong
- Built with modern web technologies for the best user experience
- Designed to make fitness engaging and rewarding
