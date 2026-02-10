import { motion } from 'motion/react';

interface AngularTraceProps {
  pathData: string;
  delay?: number;
  duration?: number;
}

export function AngularTrace({ pathData, delay = 0, duration = 3 }: AngularTraceProps) {
  return (
    <svg
      className="absolute inset-0 w-full h-full min-w-full pointer-events-none"
      preserveAspectRatio="none"
      viewBox="0 0 100 100"
    >
      <defs>
        <filter id="angularGlow">
          <feGaussianBlur stdDeviation="0.4" result="coloredBlur" />
          <feMerge>
            <feMergeNode in="coloredBlur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
        <linearGradient id="angularGradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FFC107" stopOpacity="0" />
          <stop offset="50%" stopColor="#FFC107" stopOpacity="1" />
          <stop offset="100%" stopColor="#FFC107" stopOpacity="0" />
        </linearGradient>
      </defs>
      
      {/* Base angular trace with sharp edges */}
      <motion.path
        d={pathData}
        stroke="#FFC107"
        strokeWidth="0.25"
        fill="none"
        filter="url(#angularGlow)"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 0.7 }}
        transition={{
          pathLength: { duration, delay, ease: "linear" },
          opacity: { duration: 0.3, delay }
        }}
      />
      
      {/* Animated data pulse */}
      <motion.path
        d={pathData}
        stroke="url(#angularGradient)"
        strokeWidth="0.35"
        fill="none"
        filter="url(#angularGlow)"
        strokeLinecap="round"
        strokeLinejoin="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: [0, 1, 0] }}
        transition={{
          duration: duration * 1.5,
          delay: delay + duration,
          repeat: Infinity,
          ease: "linear"
        }}
      />
    </svg>
  );
}
