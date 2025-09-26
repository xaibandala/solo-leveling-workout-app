import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Button } from "@/components/ui/button";

interface LevelUpModalProps {
  isOpen: boolean;
  onClose: () => void;
  newLevel: number;
  newRank?: string;
}

export const LevelUpModal = ({ isOpen, onClose, newLevel, newRank }: LevelUpModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative w-full max-w-md p-8 bg-gradient-to-br from-card via-card to-secondary/20 rounded-2xl shadow-level-up border border-primary/30"
          >
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
            >
              <X className="h-4 w-4" />
            </Button>
            
            <div className="text-center space-y-6">
              <motion.div
                initial={{ y: -20 }}
                animate={{ y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <h2 className="text-5xl font-bebas text-transparent bg-clip-text bg-gradient-level-up">
                  LEVEL UP!
                </h2>
              </motion.div>
              
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.4, type: "spring" }}
                className="text-8xl font-orbitron font-bold text-primary glow-text"
              >
                {newLevel}
              </motion.div>
              
              {newRank && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                  className="space-y-2"
                >
                  <p className="text-sm text-muted-foreground">NEW RANK ACHIEVED</p>
                  <p className={`text-4xl font-bebas text-level-${newRank.toLowerCase()}`}>
                    {newRank}-RANK HUNTER
                  </p>
                </motion.div>
              )}
              
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="space-y-2"
              >
                <p className="text-sm text-muted-foreground">Your power grows stronger!</p>
                <div className="flex justify-center gap-4 text-sm">
                  <span className="text-primary">+5 Strength</span>
                  <span className="text-accent">+3 Stamina</span>
                  <span className="text-secondary">+2 Agility</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};