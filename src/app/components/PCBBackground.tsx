import { motion } from 'motion/react';

export function PCBBackground() {
  return (
    <div className="absolute inset-0 w-full h-full min-w-full overflow-hidden pointer-events-none">
      {/* Angular ambient glow zones */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 opacity-20 rounded-full"
        style={{
          background: 'radial-gradient(circle, #FFC107 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.15, 0.25, 0.15],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 opacity-20 rounded-full"
        style={{
          background: 'radial-gradient(circle, #FFC107 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.15, 0.2, 0.15],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      {/* Smooth connected signal traces - like chip signals */}
      <svg className="absolute inset-0 w-full h-full min-w-full" style={{ opacity: 0.2 }} viewBox="-10 -10 120 120" preserveAspectRatio="none">
        <defs>
          <filter id="signalGlow">
            <feGaussianBlur stdDeviation="1.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          
          <linearGradient id="signalGradient1" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFC107" stopOpacity="0.3" />
            <stop offset="50%" stopColor="#FFC107" stopOpacity="1" />
            <stop offset="100%" stopColor="#FFC107" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        
        {/* Horizontal smooth traces from left */}
        <motion.path
          d="M -10 15 C 20 15, 30 18, 50 17 C 70 16, 80 20, 110 20"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 3, delay: 0.3, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M -10 30 C 15 32, 35 28, 50 30 C 65 32, 85 29, 110 30"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 3.2, delay: 0.6, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M -10 45 C 25 43, 40 47, 50 45 C 60 43, 75 48, 110 47"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.8, delay: 0.9, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M -10 60 C 20 62, 35 58, 50 60 C 65 62, 80 58, 110 60"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 3.5, delay: 0.2, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M -10 75 C 18 73, 38 77, 50 75 C 62 73, 82 77, 110 75"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={{ duration: 3, delay: 1.2, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M -10 90 C 22 88, 42 92, 50 90 C 58 88, 78 92, 110 90"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 3.3, delay: 1.5, ease: "easeInOut" }}
        />
        
        {/* Vertical smooth traces from top */}
        <motion.path
          d="M 12 -10 C 14 20, 10 30, 12 50 C 14 70, 10 80, 12 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 3.2, delay: 0.4, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 25 -10 C 23 15, 27 35, 25 50 C 23 65, 27 85, 25 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 2.9, delay: 0.8, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 38 -10 C 40 20, 36 40, 38 50 C 40 60, 36 80, 38 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.75 }}
          transition={{ duration: 3, delay: 0.5, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 50 -10 C 48 18, 52 38, 50 50 C 48 62, 52 82, 50 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.8 }}
          transition={{ duration: 3.1, delay: 0.7, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 62 -10 C 64 22, 60 42, 62 50 C 64 58, 60 78, 62 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.65 }}
          transition={{ duration: 3.3, delay: 1, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 75 -10 C 73 25, 77 45, 75 50 C 73 55, 77 75, 75 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.7 }}
          transition={{ duration: 2.8, delay: 1.3, ease: "easeInOut" }}
        />
        
        <motion.path
          d="M 88 -10 C 86 20, 90 40, 88 50 C 86 60, 90 80, 88 110"
          stroke="#FFC107"
          strokeWidth="0.8"
          fill="none"
          filter="url(#signalGlow)"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.6 }}
          transition={{ duration: 3.4, delay: 1.6, ease: "easeInOut" }}
        />
        
        {/* Pulsing signal waves along the traces */}
        {[...Array(12)].map((_, i) => {
          const isHorizontal = i % 2 === 0;
          const position = (i % 6) * 15 + 15;
          const path = isHorizontal 
            ? `M -10 ${position} C 20 ${position + 2}, 40 ${position - 2}, 50 ${position} C 60 ${position + 2}, 80 ${position - 2}, 110 ${position}`
            : `M ${position} -10 C ${position + 2} 20, ${position - 2} 40, ${position} 50 C ${position + 2} 60, ${position - 2} 80, ${position} 110`;
          
          return (
            <motion.path
              key={`pulse-${i}`}
              d={path}
              stroke="url(#signalGradient1)"
              strokeWidth="1.2"
              fill="none"
              filter="url(#signalGlow)"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ 
                pathLength: [0, 1, 0],
                opacity: [0, 0.8, 0]
              }}
              transition={{
                duration: 2.5 + i * 0.2,
                delay: 2 + i * 0.15,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          );
        })}
      </svg>
      
      {/* Connection nodes at intersections (via pads) */}
      {[
        { x: 12, y: 15 }, { x: 25, y: 30 }, { x: 38, y: 45 }, { x: 50, y: 20 }, { x: 62, y: 60 },
        { x: 75, y: 30 }, { x: 88, y: 75 }, { x: 12, y: 60 }, { x: 25, y: 90 }, { x: 38, y: 17 },
        { x: 50, y: 45 }, { x: 62, y: 30 }, { x: 75, y: 75 }, { x: 88, y: 47 }, { x: 50, y: 90 },
      ].map((pos, i) => (
        <motion.div
          key={i}
          className="absolute"
          style={{
            left: `${pos.x}%`,
            top: `${pos.y}%`,
          }}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 2 + i * 0.08, duration: 0.4 }}
        >
          {/* Via pad (circular) */}
          <div
            className="w-2 h-2 rounded-full bg-yellow-500 relative"
            style={{
              boxShadow: '0 0 8px rgba(255, 193, 7, 0.6), inset 0 0 2px rgba(0,0,0,0.4)',
            }}
          >
            {/* Via hole (center) */}
            <div 
              className="absolute inset-0 m-auto w-0.5 h-0.5 rounded-full bg-black"
            />
          </div>
        </motion.div>
      ))}
      
      {/* Active signal indicators */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`signal-${i}`}
          className="absolute w-1.5 h-1.5 bg-yellow-400 rounded-full"
          style={{
            left: `${12 + i * 11}%`,
            top: `${20 + (i % 3) * 25}%`,
            boxShadow: '0 0 12px rgba(255, 193, 7, 0.8)',
          }}
          animate={{
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.8, 1],
          }}
          transition={{
            duration: 1.2 + (i % 3) * 0.3,
            repeat: Infinity,
            delay: 2.5 + i * 0.2,
          }}
        />
      ))}
    </div>
  );
}