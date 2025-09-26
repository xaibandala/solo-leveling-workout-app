import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, CheckCircle2, Clock, SkipForward, Trophy } from "lucide-react";
import { workouts } from "@/data/workouts";
import { Exercise, Workout } from "@/types";
import { addXP, updateStats, addWorkoutToHistory, updateQuest, getQuests, getUser } from "@/lib/storage";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { LevelUpModal } from "@/components/LevelUpModal";
import { toast } from "@/hooks/use-toast";

const WorkoutSession = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const workout = workouts.find(w => w.id === id);
  
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<string[]>([]);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);
  const [exerciseTimer, setExerciseTimer] = useState(0);
  const [showLevelUp, setShowLevelUp] = useState(false);
  const [newLevel, setNewLevel] = useState(0);
  const [newRank, setNewRank] = useState<string>("");
  
  useEffect(() => {
    if (!workout) {
      navigate("/workouts");
    }
  }, [workout, navigate]);
  
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isResting && restTimer > 0) {
      interval = setInterval(() => {
        setRestTimer(prev => Math.max(0, prev - 1));
      }, 1000);
    } else if (!isResting && exerciseTimer > 0) {
      interval = setInterval(() => {
        setExerciseTimer(prev => Math.max(0, prev - 1));
      }, 1000);
    }
    
    if (restTimer === 0 && isResting) {
      setIsResting(false);
    }
    
    return () => clearInterval(interval);
  }, [isResting, restTimer, exerciseTimer]);
  
  if (!workout) return null;
  
  const currentExercise = workout.exercises[currentExerciseIndex];
  const progress = (completedExercises.length / workout.exercises.length) * 100;
  
  const handleCompleteExercise = () => {
    setCompletedExercises([...completedExercises, currentExercise.id]);
    
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setIsResting(true);
      setRestTimer(currentExercise.rest || 60);
    } else {
      handleCompleteWorkout();
    }
  };
  
  const handleSkipRest = () => {
    setIsResting(false);
    setRestTimer(0);
    moveToNextExercise();
  };
  
  const moveToNextExercise = () => {
    if (currentExerciseIndex < workout.exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      const nextExercise = workout.exercises[currentExerciseIndex + 1];
      if (nextExercise.duration) {
        setExerciseTimer(nextExercise.duration);
      }
    }
  };
  
  const handleCompleteWorkout = () => {
    const oldUser = getUser();
    const user = addXP(workout.xpReward);
    
    // Check for level up
    if (user.level > oldUser.level) {
      setNewLevel(user.level);
      
      // Check for rank up
      if (user.rank !== oldUser.rank) {
        setNewRank(user.rank);
      }
      
      setShowLevelUp(true);
    }
    
    // Update stats
    if (workout.statsReward.strength) {
      updateStats({ strength: user.stats.strength + workout.statsReward.strength });
    }
    if (workout.statsReward.stamina) {
      updateStats({ stamina: user.stats.stamina + workout.statsReward.stamina });
    }
    if (workout.statsReward.agility) {
      updateStats({ agility: user.stats.agility + workout.statsReward.agility });
    }
    
    // Add to history
    addWorkoutToHistory({
      workoutId: workout.id,
      workoutName: workout.name,
      xpEarned: workout.xpReward,
      statsGained: workout.statsReward,
    });
    
    // Update daily quest
    const quests = getQuests();
    const dailyWorkoutQuest = quests.find(q => q.requirement.type === 'workout' && !q.completed);
    if (dailyWorkoutQuest) {
      updateQuest(dailyWorkoutQuest.id, dailyWorkoutQuest.requirement.current + 1);
    }
    
    toast({
      title: "Workout Complete! 💪",
      description: `You earned ${workout.xpReward} XP!`,
    });
    
    setTimeout(() => {
      navigate("/");
    }, showLevelUp ? 3000 : 1500);
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  return (
    <div className="min-h-screen p-4 bg-gradient-dark">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate("/workouts")}
          className="text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <h1 className="text-xl font-bebas">{workout.name}</h1>
        <Badge variant="outline" className="text-primary">
          {completedExercises.length}/{workout.exercises.length}
        </Badge>
      </div>
      
      {/* Progress Bar */}
      <div className="mb-6">
        <Progress value={progress} className="h-2" />
      </div>
      
      {/* Exercise Card */}
      <AnimatePresence mode="wait">
        {isResting ? (
          <motion.div
            key="rest"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center min-h-[400px]"
          >
            <Card className="glass-card w-full max-w-md">
              <CardContent className="p-8 text-center">
                <h2 className="text-3xl font-bebas mb-4">Rest Time</h2>
                <div className="text-6xl font-orbitron font-bold text-primary mb-6">
                  {formatTime(restTimer)}
                </div>
                <p className="text-muted-foreground mb-6">
                  Next: {workout.exercises[currentExerciseIndex + 1]?.name}
                </p>
                <Button
                  onClick={handleSkipRest}
                  className="w-full bg-gradient-primary"
                >
                  <SkipForward className="h-4 w-4 mr-2" />
                  Skip Rest
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        ) : (
          <motion.div
            key={currentExercise.id}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -50 }}
            className="space-y-6"
          >
            <Card className="glass-card">
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <h2 className="text-4xl font-bebas">{currentExercise.name}</h2>
                  
                  {currentExercise.duration ? (
                    <div className="space-y-2">
                      <Clock className="h-8 w-8 mx-auto text-primary" />
                      <div className="text-5xl font-orbitron font-bold text-primary">
                        {formatTime(exerciseTimer || currentExercise.duration)}
                      </div>
                      <p className="text-muted-foreground">Hold for time</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div className="glass-card p-4 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Sets</p>
                          <p className="text-3xl font-orbitron font-bold">
                            {currentExercise.sets}
                          </p>
                        </div>
                        <div className="glass-card p-4 rounded-lg">
                          <p className="text-sm text-muted-foreground mb-1">Reps</p>
                          <p className="text-3xl font-orbitron font-bold">
                            {currentExercise.reps}
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
            
            <Button
              onClick={handleCompleteExercise}
              className="w-full h-14 text-lg bg-gradient-primary"
              disabled={exerciseTimer > 0}
            >
              <CheckCircle2 className="h-5 w-5 mr-2" />
              {exerciseTimer > 0 ? "In Progress..." : "Complete Exercise"}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Exercise List */}
      <div className="mt-8 space-y-2">
        <h3 className="text-sm font-semibold text-muted-foreground mb-3">Exercise List</h3>
        {workout.exercises.map((exercise, index) => (
          <div
            key={exercise.id}
            className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
              completedExercises.includes(exercise.id)
                ? "bg-primary/10 text-primary"
                : index === currentExerciseIndex
                ? "bg-card glass-card"
                : "text-muted-foreground"
            }`}
          >
            {completedExercises.includes(exercise.id) ? (
              <CheckCircle2 className="h-4 w-4" />
            ) : (
              <div className={`w-4 h-4 rounded-full border ${
                index === currentExerciseIndex ? "border-primary" : "border-muted"
              }`} />
            )}
            <span className="text-sm">{exercise.name}</span>
          </div>
        ))}
      </div>
      
      {/* Level Up Modal */}
      <LevelUpModal
        isOpen={showLevelUp}
        onClose={() => setShowLevelUp(false)}
        newLevel={newLevel}
        newRank={newRank}
      />
    </div>
  );
};

export default WorkoutSession;