import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Search, Filter } from "lucide-react";
import { workouts } from "@/data/workouts";
import { WorkoutCard } from "@/components/WorkoutCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useNavigate } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";

export const Workouts = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const navigate = useNavigate();
  
  useEffect(() => {
    AOS.init({
      duration: 600,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);
  
  const filteredWorkouts = workouts.filter(workout => {
    const matchesSearch = workout.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         workout.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === "all" || workout.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  
  const handleStartWorkout = (workoutId: string) => {
    navigate(`/workout/${workoutId}`);
  };
  
  return (
    <div className="min-h-screen pb-20 p-4 bg-gradient-dark">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h1 className="text-4xl font-bebas mb-2 glow-text">Training Grounds</h1>
        <p className="text-muted-foreground">Choose your path to power</p>
      </motion.div>
      
      {/* Search Bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="relative mb-6"
      >
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          type="text"
          placeholder="Search workouts..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="pl-10 bg-card/50 border-border/50 focus:border-primary/50"
        />
      </motion.div>
      
      {/* Category Tabs */}
      <Tabs value={selectedCategory} onValueChange={setSelectedCategory} className="mb-6">
        <TabsList className="grid grid-cols-5 bg-card/50">
          <TabsTrigger value="all" className="text-xs">All</TabsTrigger>
          <TabsTrigger value="strength" className="text-xs">Strength</TabsTrigger>
          <TabsTrigger value="cardio" className="text-xs">Cardio</TabsTrigger>
          <TabsTrigger value="agility" className="text-xs">Agility</TabsTrigger>
          <TabsTrigger value="flexibility" className="text-xs">Flexibility</TabsTrigger>
        </TabsList>
      </Tabs>
      
      {/* Workout Grid */}
      <div className="grid gap-4" data-aos="fade-up">
        {filteredWorkouts.length > 0 ? (
          filteredWorkouts.map((workout, index) => (
            <WorkoutCard
              key={workout.id}
              workout={workout}
              onStart={() => handleStartWorkout(workout.id)}
              index={index}
            />
          ))
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-muted-foreground">No workouts found</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};