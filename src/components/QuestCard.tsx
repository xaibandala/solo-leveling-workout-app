import { motion } from "framer-motion";
import { Clock, Trophy, CheckCircle } from "lucide-react";
import { Quest } from "@/types";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface QuestCardProps {
  quest: Quest;
  onComplete?: () => void;
}

export const QuestCard = ({ quest, onComplete }: QuestCardProps) => {
  const progress = (quest.requirement.current / quest.requirement.target) * 100;
  const isCompleted = quest.completed;
  
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02 }}
      className={`${isCompleted ? 'opacity-60' : ''}`}
    >
      <Card className="glass-card border-border/50 hover:border-primary/30 transition-all duration-300">
        <CardContent className="p-4">
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                {isCompleted ? (
                  <CheckCircle className="h-4 w-4 text-level-a" />
                ) : (
                  <Clock className="h-4 w-4 text-muted-foreground" />
                )}
                <span className="text-xs text-muted-foreground uppercase">
                  {quest.type} Quest
                </span>
              </div>
              <h3 className="font-semibold text-foreground">{quest.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{quest.description}</p>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Trophy className="h-4 w-4" />
              <span className="text-sm font-bold">+{quest.xpReward}</span>
            </div>
          </div>
          
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className={isCompleted ? "text-level-a" : "text-foreground"}>
                {quest.requirement.current}/{quest.requirement.target}
              </span>
            </div>
            <Progress 
              value={progress} 
              className="h-2"
            />
          </div>
          
          {isCompleted && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-3 text-center text-level-a font-semibold text-sm"
            >
              Quest Complete! ✨
            </motion.div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};