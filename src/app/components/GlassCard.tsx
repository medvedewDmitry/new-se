import { motion } from 'motion/react';
import { ReactNode } from 'react';

interface GlassCardProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

export function GlassCard({ children, delay = 0, className = '' }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: "easeOut" }}
      className={`relative backdrop-blur-md bg-white/10 border border-white/20 rounded-2xl p-6 shadow-2xl ${className}`}
      style={{
        backdropFilter: 'blur(12px)',
      }}
    >
      {children}
    </motion.div>
  );
}
