import { motion } from "framer-motion";
import { Dumbbell, Zap, Wind, Heart, Trophy, Clock } from "lucide-react";
import { Workout } from "@/types";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface WorkoutCardProps {
  workout: Workout;
  onStart: () => void;
  index?: number;
}

const categoryIcons = {
  strength: Dumbbell,
  cardio: Heart,
  agility: Wind,
  flexibility: Zap,
};

const difficultyColors = {
  beginner: "level-e",
  intermediate: "level-c",
  advanced: "level-b",
  hunter: "level-s",
};

export const WorkoutCard = ({ workout, onStart, index = 0 }: WorkoutCardProps) => {
  const Icon = categoryIcons[workout.category];
  const difficultyColor = difficultyColors[workout.difficulty];
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ y: -5 }}
      className="h-full"
    >
      <Card className="glass-card border-border/50 hover:border-primary/30 transition-all duration-300 h-full flex flex-col">
        <CardHeader className="pb-3">
          <div className="flex items-start justify-between mb-2">
            <div className={`p-2 rounded-lg bg-${difficultyColor}/10`}>
              <Icon className={`h-5 w-5 text-${difficultyColor}`} />
            </div>
            <Badge variant="outline" className={`text-${difficultyColor} border-${difficultyColor}/30`}>
              {workout.difficulty}
            </Badge>
          </div>
          <h3 className="text-xl font-bebas tracking-wide">{workout.name}</h3>
          <p className="text-sm text-muted-foreground">{workout.description}</p>
        </CardHeader>
        
        <CardContent className="flex-1 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center gap-4 text-sm">
              <div className="flex items-center gap-1">
                <Clock className="h-4 w-4 text-muted-foreground" />
                <span>{workout.exercises.length} exercises</span>
              </div>
              <div className="flex items-center gap-1">
                <Trophy className="h-4 w-4 text-primary" />
                <span className="font-semibold">+{workout.xpReward} XP</span>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-2">
              {workout.statsReward.strength && (
                <span className="text-xs px-2 py-1 rounded bg-accent/10 text-accent">
                  +{workout.statsReward.strength} STR
                </span>
              )}
              {workout.statsReward.stamina && (
                <span className="text-xs px-2 py-1 rounded bg-primary/10 text-primary">
                  +{workout.statsReward.stamina} STA
                </span>
              )}
              {workout.statsReward.agility && (
                <span className="text-xs px-2 py-1 rounded bg-secondary/10 text-secondary-foreground">
                  +{workout.statsReward.agility} AGI
                </span>
              )}
            </div>
          </div>
          
          <Button
            onClick={onStart}
            className="w-full mt-4 bg-gradient-primary hover:opacity-90 transition-opacity"
          >
            Start Training
          </Button>
        </CardContent>
      </Card>
    </motion.div>
  );
};