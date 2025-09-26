import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { User as UserIcon, Award, Activity, TrendingUp, Settings, LogOut } from "lucide-react";
import { getUser, getWorkoutHistory } from "@/lib/storage";
import { User, WorkoutHistory } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import AOS from "aos";
import "aos/dist/aos.css";

export const Profile = () => {
  const [user, setUser] = useState<User | null>(null);
  const [history, setHistory] = useState<WorkoutHistory[]>([]);
  
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
    });
    
    setUser(getUser());
    setHistory(getWorkoutHistory());
  }, []);
  
  if (!user) return null;
  
  const totalXPEarned = history.reduce((sum, workout) => sum + workout.xpEarned, 0);
  const averageXPPerWorkout = history.length > 0 ? Math.floor(totalXPEarned / history.length) : 0;
  const rankColor = `level-${user.rank.toLowerCase()}`;
  
  // Calculate progress to next rank
  const rankThresholds = { E: 0, D: 10, C: 20, B: 30, A: 40, S: 50 };
  const currentRankLevel = rankThresholds[user.rank];
  const nextRank = user.rank === 'S' ? null : String.fromCharCode(user.rank.charCodeAt(0) - 1);
  const nextRankLevel = nextRank ? rankThresholds[nextRank as keyof typeof rankThresholds] : 100;
  const rankProgress = ((user.level - currentRankLevel) / (nextRankLevel - currentRankLevel)) * 100;
  
  return (
    <div className="min-h-screen pb-20 p-4 bg-gradient-dark">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card className="glass-card border-primary/20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-20" />
          <CardHeader className="relative">
            <div className="flex items-center gap-4">
              <div className="w-20 h-20 rounded-full bg-gradient-primary flex items-center justify-center">
                <UserIcon className="h-10 w-10 text-primary-foreground" />
              </div>
              <div className="flex-1">
                <h1 className="text-2xl font-bebas">{user.name}</h1>
                <Badge 
                  variant="outline" 
                  className={`text-${rankColor} border-${rankColor}/30 font-orbitron mt-1`}
                >
                  {user.rank}-Rank Hunter • Level {user.level}
                </Badge>
              </div>
            </div>
          </CardHeader>
        </Card>
      </motion.div>
      
      {/* Stats Overview */}
      <div className="grid grid-cols-2 gap-3 mb-6" data-aos="fade-up">
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <Activity className="h-4 w-4 text-primary" />
              <span className="text-xs text-muted-foreground">Total Workouts</span>
            </div>
            <p className="text-2xl font-orbitron font-bold">{user.totalWorkouts}</p>
          </CardContent>
        </Card>
        <Card className="glass-card">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-1">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span className="text-xs text-muted-foreground">Daily Streak</span>
            </div>
            <p className="text-2xl font-orbitron font-bold">{user.dailyStreak}</p>
          </CardContent>
        </Card>
      </div>
      
      {/* Rank Progress */}
      {nextRank && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          <Card className="glass-card">
            <CardContent className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium">Progress to {nextRank}-Rank</span>
                <span className="text-sm text-muted-foreground">
                  Level {user.level} / {nextRankLevel}
                </span>
              </div>
              <Progress value={rankProgress} className="h-3" />
            </CardContent>
          </Card>
        </motion.div>
      )}
      
      {/* Tabs */}
      <Tabs defaultValue="stats" className="space-y-4">
        <TabsList className="grid grid-cols-2 bg-card/50">
          <TabsTrigger value="stats">Stats</TabsTrigger>
          <TabsTrigger value="history">History</TabsTrigger>
        </TabsList>
        
        <TabsContent value="stats" className="space-y-4">
          <div data-aos="fade-up" data-aos-delay="200">
            <h3 className="text-lg font-bebas mb-3 flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" />
              Hunter Attributes
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <Card className="glass-card">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Strength</p>
                  <p className="text-xl font-orbitron font-bold text-accent">{user.stats.strength}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Stamina</p>
                  <p className="text-xl font-orbitron font-bold text-primary">{user.stats.stamina}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Agility</p>
                  <p className="text-xl font-orbitron font-bold text-secondary-foreground">{user.stats.agility}</p>
                </CardContent>
              </Card>
              <Card className="glass-card">
                <CardContent className="p-3">
                  <p className="text-xs text-muted-foreground mb-1">Intelligence</p>
                  <p className="text-xl font-orbitron font-bold text-muted-foreground">{user.stats.intelligence}</p>
                </CardContent>
              </Card>
            </div>
          </div>
          
          <div data-aos="fade-up" data-aos-delay="300">
            <h3 className="text-lg font-bebas mb-3">Statistics</h3>
            <Card className="glass-card">
              <CardContent className="p-4 space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Total XP Earned</span>
                  <span className="font-orbitron font-bold">{totalXPEarned}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Avg XP per Workout</span>
                  <span className="font-orbitron font-bold">{averageXPPerWorkout}</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="history" className="space-y-3">
          {history.length > 0 ? (
            history.slice(0, 10).map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <Card className="glass-card">
                  <CardContent className="p-3">
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold">{entry.workoutName}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(entry.completedAt).toLocaleDateString()}
                        </p>
                      </div>
                      <Badge variant="outline" className="text-primary">
                        +{entry.xpEarned} XP
                      </Badge>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="text-center py-8">
              <p className="text-muted-foreground">No workout history yet</p>
            </div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};