import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Scroll, Calendar, Trophy } from "lucide-react";
import { getQuests, generateDailyQuests } from "@/lib/storage";
import { Quest } from "@/types";
import { QuestCard } from "@/components/QuestCard";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import AOS from "aos";
import "aos/dist/aos.css";

export const Quests = () => {
  const [quests, setQuests] = useState<Quest[]>([]);
  const [activeTab, setActiveTab] = useState<"active" | "completed">("active");
  
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
    });
    loadQuests();
  }, []);
  
  const loadQuests = () => {
    const allQuests = getQuests();
    setQuests(allQuests);
  };
  
  const handleRefreshQuests = () => {
    const newQuests = generateDailyQuests();
    setQuests(newQuests);
  };
  
  const activeQuests = quests.filter(q => !q.completed);
  const completedQuests = quests.filter(q => q.completed);
  
  return (
    <div className="min-h-screen pb-20 p-4 bg-gradient-dark">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <div className="flex items-center justify-between mb-2">
          <h1 className="text-4xl font-bebas glow-text">Quest Board</h1>
          <Button
            variant="outline"
            size="sm"
            onClick={handleRefreshQuests}
            className="border-primary/30 hover:bg-primary/10"
          >
            <Calendar className="h-4 w-4 mr-2" />
            New Quests
          </Button>
        </div>
        <p className="text-muted-foreground">Complete missions to earn rewards</p>
      </motion.div>
      
      {/* Stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-2 gap-3 mb-6"
      >
        <div className="glass-card p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-1">
            <Scroll className="h-4 w-4 text-primary" />
            <span className="text-sm text-muted-foreground">Active</span>
          </div>
          <p className="text-2xl font-orbitron font-bold">{activeQuests.length}</p>
        </div>
        <div className="glass-card p-4 rounded-xl">
          <div className="flex items-center gap-2 mb-1">
            <Trophy className="h-4 w-4 text-level-a" />
            <span className="text-sm text-muted-foreground">Completed</span>
          </div>
          <p className="text-2xl font-orbitron font-bold">{completedQuests.length}</p>
        </div>
      </motion.div>
      
      {/* Quest Tabs */}
      <Tabs value={activeTab} onValueChange={(value) => setActiveTab(value as "active" | "completed")}>
        <TabsList className="grid grid-cols-2 mb-4 bg-card/50">
          <TabsTrigger value="active">Active</TabsTrigger>
          <TabsTrigger value="completed">Completed</TabsTrigger>
        </TabsList>
        
        <TabsContent value="active" className="space-y-3">
          {activeQuests.length > 0 ? (
            activeQuests.map((quest, index) => (
              <div key={quest.id} data-aos="fade-up" data-aos-delay={index * 50}>
                <QuestCard quest={quest} onComplete={loadQuests} />
              </div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground mb-4">No active quests</p>
              <Button onClick={handleRefreshQuests}>Generate New Quests</Button>
            </motion.div>
          )}
        </TabsContent>
        
        <TabsContent value="completed" className="space-y-3">
          {completedQuests.length > 0 ? (
            completedQuests.map((quest, index) => (
              <div key={quest.id} data-aos="fade-up" data-aos-delay={index * 50}>
                <QuestCard quest={quest} />
              </div>
            ))
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-12"
            >
              <p className="text-muted-foreground">No completed quests yet</p>
            </motion.div>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
};