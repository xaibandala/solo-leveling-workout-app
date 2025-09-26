import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  label: string;
  value: number;
  color?: string;
  delay?: number;
}

export const StatCard = ({ icon: Icon, label, value, color = "primary", delay = 0 }: StatCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.3 }}
      className="glass-card p-4 rounded-xl glow-border hover:shadow-glow transition-all duration-300"
    >
      <div className="flex items-center gap-3">
        <div className={`p-2 rounded-lg bg-${color}/10`}>
          <Icon className={`h-5 w-5 text-${color}`} />
        </div>
        <div className="flex-1">
          <p className="text-xs text-muted-foreground uppercase tracking-wider">{label}</p>
          <motion.p
            key={value}
            initial={{ scale: 1.2 }}
            animate={{ scale: 1 }}
            className="text-2xl font-orbitron font-bold"
          >
            {value}
          </motion.p>
        </div>
      </div>
    </motion.div>
  );
};