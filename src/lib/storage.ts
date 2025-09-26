import { User, Quest, WorkoutHistory } from "@/types";

const STORAGE_KEYS = {
  USER: 'solo-leveling-user',
  QUESTS: 'solo-leveling-quests',
  HISTORY: 'solo-leveling-history',
};

// User Management
export const getUser = (): User => {
  const stored = localStorage.getItem(STORAGE_KEYS.USER);
  if (stored) {
    return JSON.parse(stored);
  }
  
  const newUser: User = {
    id: crypto.randomUUID(),
    name: 'Hunter',
    level: 1,
    xp: 0,
    xpToNextLevel: 100,
    rank: 'E',
    stats: {
      strength: 10,
      stamina: 10,
      agility: 10,
      intelligence: 10,
    },
    dailyStreak: 0,
    totalWorkouts: 0,
  };
  
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(newUser));
  return newUser;
};

export const updateUser = (user: User): void => {
  localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
};

export const addXP = (amount: number): User => {
  const user = getUser();
  user.xp += amount;
  
  // Check for level up
  while (user.xp >= user.xpToNextLevel) {
    user.xp -= user.xpToNextLevel;
    user.level += 1;
    user.xpToNextLevel = Math.floor(user.xpToNextLevel * 1.5);
    
    // Update rank based on level
    if (user.level >= 50) user.rank = 'S';
    else if (user.level >= 40) user.rank = 'A';
    else if (user.level >= 30) user.rank = 'B';
    else if (user.level >= 20) user.rank = 'C';
    else if (user.level >= 10) user.rank = 'D';
  }
  
  updateUser(user);
  return user;
};

export const updateStats = (stats: Partial<User['stats']>): void => {
  const user = getUser();
  user.stats = { ...user.stats, ...stats };
  updateUser(user);
};

// Quest Management
export const getQuests = (): Quest[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.QUESTS);
  if (stored) {
    const quests = JSON.parse(stored);
    // Filter out expired quests
    const now = new Date();
    return quests.filter((q: Quest) => new Date(q.expiresAt) > now);
  }
  return generateDailyQuests();
};

export const generateDailyQuests = (): Quest[] => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(0, 0, 0, 0);
  
  const quests: Quest[] = [
    {
      id: crypto.randomUUID(),
      title: "Daily Training",
      description: "Complete any workout today",
      type: 'daily',
      requirement: {
        type: 'workout',
        target: 1,
        current: 0,
      },
      xpReward: 50,
      completed: false,
      expiresAt: tomorrow,
    },
    {
      id: crypto.randomUUID(),
      title: "Push-up Master",
      description: "Complete 50 push-ups",
      type: 'daily',
      requirement: {
        type: 'exercise',
        target: 50,
        current: 0,
      },
      xpReward: 30,
      completed: false,
      expiresAt: tomorrow,
    },
    {
      id: crypto.randomUUID(),
      title: "Endurance Hunter",
      description: "Exercise for 30 minutes",
      type: 'daily',
      requirement: {
        type: 'exercise',
        target: 30,
        current: 0,
      },
      xpReward: 40,
      completed: false,
      expiresAt: tomorrow,
    },
  ];
  
  localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(quests));
  return quests;
};

export const updateQuest = (questId: string, progress: number): void => {
  const quests = getQuests();
  const quest = quests.find(q => q.id === questId);
  if (quest) {
    quest.requirement.current = Math.min(progress, quest.requirement.target);
    if (quest.requirement.current >= quest.requirement.target) {
      quest.completed = true;
      addXP(quest.xpReward);
    }
    localStorage.setItem(STORAGE_KEYS.QUESTS, JSON.stringify(quests));
  }
};

// Workout History
export const getWorkoutHistory = (): WorkoutHistory[] => {
  const stored = localStorage.getItem(STORAGE_KEYS.HISTORY);
  return stored ? JSON.parse(stored) : [];
};

export const addWorkoutToHistory = (workout: Omit<WorkoutHistory, 'id' | 'completedAt'>): void => {
  const history = getWorkoutHistory();
  const newEntry: WorkoutHistory = {
    ...workout,
    id: crypto.randomUUID(),
    completedAt: new Date(),
  };
  history.unshift(newEntry);
  // Keep only last 50 workouts
  if (history.length > 50) {
    history.pop();
  }
  localStorage.setItem(STORAGE_KEYS.HISTORY, JSON.stringify(history));
  
  // Update user stats
  const user = getUser();
  user.totalWorkouts += 1;
  updateUser(user);
};
