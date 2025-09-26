import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Sword, Shield, Zap, Brain, Flame, Target } from "lucide-react";
import { getUser, getQuests } from "@/lib/storage";
import { User, Quest } from "@/types";
import { XPBar } from "@/components/XPBar";
import { StatCard } from "@/components/StatCard";
import { QuestCard } from "@/components/QuestCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import AOS from "aos";
import "aos/dist/aos.css";

export const Dashboard = () => {
  const [user, setUser] = useState<User | null>(null);
  const [dailyQuest, setDailyQuest] = useState<Quest | null>(null);
  
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
    });
    
    const userData = getUser();
    setUser(userData);
    
    const quests = getQuests();
    const daily = quests.find(q => q.type === 'daily' && !q.completed);
    setDailyQuest(daily || null);
  }, []);
  
  if (!user) return null;
  
  const rankColor = `level-${user.rank.toLowerCase()}`;
  
  return (
    <div className="min-h-screen pb-20 p-4 bg-gradient-dark">
      {/* Hero Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <Card className="glass-card border-primary/20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-glow opacity-30" />
          <CardHeader className="relative">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bebas mb-1">
                  Welcome Back, {user.name}
                </h1>
                <div className="flex items-center gap-3">
                  <Badge 
                    variant="outline" 
                    className={`text-${rankColor} border-${rankColor}/30 font-orbitron`}
                  >
                    {user.rank}-Rank Hunter
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Flame className="h-4 w-4 text-orange-500" />
                    <span className="text-sm font-semibold">{user.dailyStreak} day streak</span>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm text-muted-foreground">Total Workouts</p>
                <p className="text-2xl font-orbitron font-bold">{user.totalWorkouts}</p>
              </div>
            </div>
            
            <XPBar current={user.xp} max={user.xpToNextLevel} level={user.level} />
          </CardHeader>
        </Card>
      </motion.div>
      
      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3 mb-6" data-aos="fade-up">
        <StatCard
          icon={Sword}
          label="Strength"
          value={user.stats.strength}
          color="accent"
          delay={0.1}
        />
        <StatCard
          icon={Shield}
          label="Stamina"
          value={user.stats.stamina}
          color="primary"
          delay={0.2}
        />
        <StatCard
          icon={Zap}
          label="Agility"
          value={user.stats.agility}
          color="secondary"
          delay={0.3}
        />
        <StatCard
          icon={Brain}
          label="Intelligence"
          value={user.stats.intelligence}
          color="muted"
          delay={0.4}
        />
      </div>
      
      {/* Daily Mission */}
      {dailyQuest && (
        <div data-aos="fade-up" data-aos-delay="300">
          <div className="flex items-center gap-2 mb-3">
            <Target className="h-5 w-5 text-primary" />
            <h2 className="text-xl font-bebas">Daily Mission</h2>
          </div>
          <QuestCard quest={dailyQuest} />
        </div>
      )}
    </div>
  );
};