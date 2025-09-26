export interface User {
  id: string;
  name: string;
  level: number;
  xp: number;
  xpToNextLevel: number;
  rank: 'E' | 'D' | 'C' | 'B' | 'A' | 'S';
  stats: {
    strength: number;
    stamina: number;
    agility: number;
    intelligence: number;
  };
  dailyStreak: number;
  totalWorkouts: number;
  avatar?: string;
}

export interface Workout {
  id: string;
  name: string;
  description: string;
  category: 'strength' | 'cardio' | 'agility' | 'flexibility';
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'hunter';
  exercises: Exercise[];
  xpReward: number;
  statsReward: {
    strength?: number;
    stamina?: number;
    agility?: number;
  };
}

export interface Exercise {
  id: string;
  name: string;
  sets?: number;
  reps?: number;
  duration?: number; // in seconds
  rest?: number; // in seconds
  completed?: boolean;
}

export interface Quest {
  id: string;
  title: string;
  description: string;
  type: 'daily' | 'weekly';
  requirement: {
    type: 'workout' | 'exercise' | 'streak';
    target: number;
    current: number;
  };
  xpReward: number;
  completed: boolean;
  expiresAt: Date;
}

export interface WorkoutHistory {
  id: string;
  workoutId: string;
  workoutName: string;
  completedAt: Date;
  xpEarned: number;
  statsGained: {
    strength?: number;
    stamina?: number;
    agility?: number;
  };
}