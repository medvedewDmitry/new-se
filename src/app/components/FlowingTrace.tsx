import { motion } from 'motion/react';

interface FlowingTraceProps {
  pathData: string;
  delay?: number;
  duration?: number;
}

export function FlowingTrace({ pathData, delay = 0, duration = 3 }: FlowingTraceProps) {
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <defs>
        <filter id="glow">
          <feGaussianBlur stdDeviation="0.5" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="traceGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFC107" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Base trace */}
      <motion.path
        d={pathData}
        stroke="#FFC107"
        strokeWidth="0.3"
        fill="none"
        filter="url(#glow)"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.6 }}
        transition={{
          pathLength: { duration, delay, ease: "easeInOut" },
          opacity: { duration: 0.5, delay }
        }}
      />
      
      {/* Animated pulse */}
      <motion.path
        d={pathData}
        stroke="url(#traceGradient)"
        strokeWidth="0.4"
        fill="none"
        filter="url(#glow)"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 0] }}
        transition={{
          duration: duration * 2,
          delay: delay + duration,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </svg>
  );
}
