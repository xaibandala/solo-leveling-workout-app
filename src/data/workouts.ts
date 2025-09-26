import { Workout } from "@/types";

export const workouts: Workout[] = [
  // Strength Workouts
  {
    id: "dungeon-warmup",
    name: "Dungeon Warm-up",
    description: "Prepare your body for the challenges ahead",
    category: "strength",
    difficulty: "beginner",
    xpReward: 50,
    statsReward: {
      strength: 2,
      stamina: 1,
    },
    exercises: [
      { id: "pushups", name: "Push-ups", sets: 3, reps: 10, rest: 60 },
      { id: "squats", name: "Bodyweight Squats", sets: 3, reps: 15, rest: 45 },
      { id: "plank", name: "Plank Hold", sets: 3, duration: 30, rest: 30 },
      { id: "lunges", name: "Lunges", sets: 3, reps: 10, rest: 45 },
    ],
  },
  {
    id: "hunters-strength",
    name: "Hunter's Strength Training",
    description: "Build the power of an S-rank hunter",
    category: "strength",
    difficulty: "intermediate",
    xpReward: 100,
    statsReward: {
      strength: 5,
      stamina: 2,
    },
    exercises: [
      { id: "diamond-pushups", name: "Diamond Push-ups", sets: 4, reps: 12, rest: 60 },
      { id: "jump-squats", name: "Jump Squats", sets: 4, reps: 15, rest: 60 },
      { id: "burpees", name: "Burpees", sets: 3, reps: 10, rest: 90 },
      { id: "mountain-climbers", name: "Mountain Climbers", sets: 3, duration: 45, rest: 45 },
      { id: "pull-ups", name: "Pull-ups", sets: 3, reps: 8, rest: 90 },
    ],
  },
  {
    id: "boss-battle",
    name: "Boss Battle Training",
    description: "Only the strongest hunters survive",
    category: "strength",
    difficulty: "hunter",
    xpReward: 200,
    statsReward: {
      strength: 8,
      stamina: 4,
      agility: 2,
    },
    exercises: [
      { id: "muscle-ups", name: "Muscle-ups", sets: 5, reps: 5, rest: 120 },
      { id: "pistol-squats", name: "Pistol Squats", sets: 4, reps: 8, rest: 90 },
      { id: "handstand-pushups", name: "Handstand Push-ups", sets: 3, reps: 10, rest: 120 },
      { id: "dragon-flags", name: "Dragon Flags", sets: 3, reps: 10, rest: 90 },
      { id: "explosive-burpees", name: "Explosive Burpees", sets: 5, reps: 15, rest: 90 },
    ],
  },
  // Cardio Workouts
  {
    id: "gate-runner",
    name: "Gate Runner",
    description: "Speed through dungeons with enhanced endurance",
    category: "cardio",
    difficulty: "beginner",
    xpReward: 60,
    statsReward: {
      stamina: 3,
      agility: 2,
    },
    exercises: [
      { id: "jogging", name: "Light Jogging", duration: 600, rest: 60 },
      { id: "jumping-jacks", name: "Jumping Jacks", sets: 3, duration: 60, rest: 30 },
      { id: "high-knees", name: "High Knees", sets: 3, duration: 45, rest: 30 },
      { id: "butt-kicks", name: "Butt Kicks", sets: 3, duration: 45, rest: 30 },
    ],
  },
  {
    id: "shadow-exchange",
    name: "Shadow Exchange Training",
    description: "Move like Sung Jin-Woo's shadows",
    category: "agility",
    difficulty: "advanced",
    xpReward: 150,
    statsReward: {
      agility: 6,
      stamina: 3,
    },
    exercises: [
      { id: "box-jumps", name: "Box Jumps", sets: 4, reps: 12, rest: 60 },
      { id: "lateral-bounds", name: "Lateral Bounds", sets: 4, reps: 20, rest: 45 },
      { id: "agility-ladder", name: "Agility Ladder Drills", sets: 5, duration: 60, rest: 45 },
      { id: "single-leg-hops", name: "Single Leg Hops", sets: 3, reps: 15, rest: 45 },
      { id: "parkour-vaults", name: "Parkour Vaults", sets: 3, reps: 10, rest: 60 },
    ],
  },
  // Flexibility Workouts
  {
    id: "recovery-meditation",
    name: "Recovery Meditation",
    description: "Rest and recover like a true hunter",
    category: "flexibility",
    difficulty: "beginner",
    xpReward: 40,
    statsReward: {
      stamina: 1,
    },
    exercises: [
      { id: "forward-fold", name: "Forward Fold", duration: 60, rest: 0 },
      { id: "pigeon-pose", name: "Pigeon Pose", duration: 90, rest: 0 },
      { id: "cat-cow", name: "Cat-Cow Stretch", sets: 2, reps: 15, rest: 0 },
      { id: "child-pose", name: "Child's Pose", duration: 120, rest: 0 },
      { id: "corpse-pose", name: "Corpse Pose", duration: 300, rest: 0 },
    ],
  },
];