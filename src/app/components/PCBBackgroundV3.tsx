import { motion } from 'motion/react';

export function PCBBackgroundV3() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Angular ambient glow zones */}
      <motion.div
        className="absolute top-1/4 left-1/4 w-96 h-96 opacity-20"
        style={{
          background: 'linear-gradient(135deg, #FFC107 0%, transparent 70%)',
          filter: 'blur(60px)',
          clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.2, 0.3, 0.2],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
      
      <motion.div
        className="absolute bottom-1/3 right-1/4 w-80 h-80 opacity-20"
        style={{
          background: 'linear-gradient(45deg, #FFC107 0%, transparent 70%)',
          filter: 'blur(60px)',
          clipPath: 'polygon(25% 0%, 75% 0%, 100% 25%, 100% 75%, 75% 100%, 25% 100%, 0% 75%, 0% 25%)',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.2, 0.25, 0.2],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2
        }}
      />
      
      {/* Advanced Microstrip transmission line patterns */}
      <svg className="absolute inset-0 w-full h-full opacity-12">
        <defs>
          {/* Serpentine delay line microstrip */}
          <pattern id="serpentineMicrostrip" width="120" height="100" patternUnits="userSpaceOnUse">
            {/* Ground plane */}
            <rect x="0" y="0" width="120" height="100" fill="#FFC107" opacity="0.08" />
            
            {/* Serpentine trace for length matching */}
            <path 
              d="M 10 50 L 30 50 L 30 30 L 50 30 L 50 70 L 70 70 L 70 30 L 90 30 L 90 50 L 110 50" 
              stroke="#FFC107" 
              strokeWidth="2" 
              fill="none" 
              opacity="0.6"
            />
            
            {/* Center conductor highlight */}
            <path 
              d="M 10 50 L 30 50 L 30 30 L 50 30 L 50 70 L 70 70 L 70 30 L 90 30 L 90 50 L 110 50" 
              stroke="#FFC107" 
              strokeWidth="0.8" 
              fill="none" 
              opacity="1"
            />
            
            {/* Via stitching along ground */}
            <circle cx="20" cy="20" r="1" fill="#FFC107" opacity="0.5" />
            <circle cx="60" cy="20" r="1" fill="#FFC107" opacity="0.5" />
            <circle cx="100" cy="20" r="1" fill="#FFC107" opacity="0.5" />
            <circle cx="20" cy="80" r="1" fill="#FFC107" opacity="0.5" />
            <circle cx="60" cy="80" r="1" fill="#FFC107" opacity="0.5" />
            <circle cx="100" cy="80" r="1" fill="#FFC107" opacity="0.5" />
          </pattern>
          
          {/* High-speed differential pair with edge coupling */}
          <pattern id="edgeCoupledDiff" width="100" height="60" patternUnits="userSpaceOnUse">
            {/* Ground plane with clearance */}
            <rect x="0" y="25" width="100" height="10" fill="#FFC107" opacity="0.12" />
            
            {/* Differential pair - positive */}
            <rect x="0" y="27" width="100" height="1.5" fill="#FFC107" opacity="0.75" />
            {/* Differential pair - negative */}
            <rect x="0" y="31.5" width="100" height="1.5" fill="#FFC107" opacity="0.75" />
            
            {/* Controlled impedance spacing markers */}
            <line x1="25" y1="26" x2="25" y2="34" stroke="#FFC107" strokeWidth="0.2" opacity="0.3" strokeDasharray="1,1" />
            <line x1="75" y1="26" x2="75" y2="34" stroke="#FFC107" strokeWidth="0.2" opacity="0.3" strokeDasharray="1,1" />
          </pattern>
          
          {/* Coplanar waveguide (CPW) structure */}
          <pattern id="coplanarWaveguide" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Center conductor */}
            <rect x="0" y="37" width="80" height="6" fill="#FFC107" opacity="0.8" />
            
            {/* Ground planes on sides */}
            <rect x="0" y="30" width="80" height="4" fill="#FFC107" opacity="0.25" />
            <rect x="0" y="46" width="80" height="4" fill="#FFC107" opacity="0.25" />
            
            {/* Gap markers */}
            <rect x="0" y="34.5" width="80" height="2" fill="black" opacity="0.3" />
            <rect x="0" y="43.5" width="80" height="2" fill="black" opacity="0.3" />
            
            {/* Bond wire connections */}
            <circle cx="20" cy="40" r="1.5" fill="#FFC107" opacity="0.6" />
            <circle cx="60" cy="40" r="1.5" fill="#FFC107" opacity="0.6" />
          </pattern>
          
          {/* Via array for thermal/ground */}
          <pattern id="viaArray" width="40" height="40" patternUnits="userSpaceOnUse">
            {/* Ground fill */}
            <rect x="0" y="0" width="40" height="40" fill="#FFC107" opacity="0.05" />
            
            {/* Via grid (thermal vias) */}
            <circle cx="10" cy="10" r="1.2" fill="#FFC107" opacity="0.5" stroke="#FFC107" strokeWidth="0.5" />
            <circle cx="30" cy="10" r="1.2" fill="#FFC107" opacity="0.5" stroke="#FFC107" strokeWidth="0.5" />
            <circle cx="10" cy="30" r="1.2" fill="#FFC107" opacity="0.5" stroke="#FFC107" strokeWidth="0.5" />
            <circle cx="30" cy="30" r="1.2" fill="#FFC107" opacity="0.5" stroke="#FFC107" strokeWidth="0.5" />
            
            {/* Via holes */}
            <circle cx="10" cy="10" r="0.4" fill="black" opacity="0.7" />
            <circle cx="30" cy="10" r="0.4" fill="black" opacity="0.7" />
            <circle cx="10" cy="30" r="0.4" fill="black" opacity="0.7" />
            <circle cx="30" cy="30" r="0.4" fill="black" opacity="0.7" />
          </pattern>
          
          {/* Impedance-matched 45° bend */}
          <pattern id="chamferedBend" width="60" height="60" patternUnits="userSpaceOnUse">
            {/* Ground reference */}
            <rect x="0" y="0" width="60" height="60" fill="#FFC107" opacity="0.06" />
            
            {/* Trace with chamfered 45° bend */}
            <path 
              d="M 5 30 L 25 30 L 35 40 L 55 40" 
              stroke="#FFC107" 
              strokeWidth="2.5" 
              fill="none" 
              opacity="0.5"
            />
            <path 
              d="M 5 30 L 25 30 L 35 40 L 55 40" 
              stroke="#FFC107" 
              strokeWidth="1" 
              fill="none" 
              opacity="1"
            />
            
            {/* Chamfer detail */}
            <line x1="25" y1="30" x2="35" y2="40" stroke="#FFC107" strokeWidth="1.5" opacity="0.8" />
          </pattern>
        </defs>
        
        {/* Layer 1: Serpentine delay lines */}
        <rect width="100%" height="100%" fill="url(#serpentineMicrostrip)" />
        
        {/* Layer 2: Edge-coupled differential pairs (rotated) */}
        <g opacity="0.7" transform="rotate(90 960 540)">
          <rect x="-500" y="-500" width="2000" height="2000" fill="url(#edgeCoupledDiff)" />
        </g>
        
        {/* Layer 3: Coplanar waveguides at 45° */}
        <g opacity="0.5" transform="rotate(45 960 540)">
          <rect x="-700" y="-700" width="2400" height="2400" fill="url(#coplanarWaveguide)" />
        </g>
        
        {/* Layer 4: Via arrays in corners */}
        <rect x="0" y="0" width="30%" height="30%" fill="url(#viaArray)" opacity="0.8" />
        <rect x="70%" y="0" width="30%" height="30%" fill="url(#viaArray)" opacity="0.8" />
        <rect x="0" y="70%" width="30%" height="30%" fill="url(#viaArray)" opacity="0.8" />
        <rect x="70%" y="70%" width="30%" height="30%" fill="url(#viaArray)" opacity="0.8" />
        
        {/* Layer 5: Chamfered bends at 135° */}
        <g opacity="0.6" transform="rotate(135 960 540)">
          <rect x="-500" y="-500" width="2000" height="2000" fill="url(#chamferedBend)" />
        </g>
      </svg>
      
      {/* SMD component pads at strategic locations */}
      {[...Array(12)].map((_, i) => {
        const x = (i % 4) * 25 + 12 + Math.random() * 8;
        const y = Math.floor(i / 4) * 30 + 15 + Math.random() * 8;
        return (
          <motion.div
            key={i}
            className="absolute"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
          >
            {/* SMD pad (rectangular) */}
            <div
              className="w-3 h-2 bg-yellow-500 relative"
              style={{
                boxShadow: '0 0 10px rgba(255, 193, 7, 0.6), inset 0 1px 2px rgba(255,255,255,0.3)',
                borderRadius: '1px',
              }}
            >
              {/* Solder mask opening */}
              <div 
                className="absolute inset-0.5 border border-yellow-600/30"
                style={{ borderRadius: '0.5px' }}
              />
            </div>
          </motion.div>
        );
      })}
      
      {/* Active trace signal flow indicators */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`signal-${i}`}
          className="absolute w-1.5 h-1.5 bg-yellow-400 rounded-sm"
          style={{
            left: `${15 + i * 12}%`,
            top: `${25 + (i % 3) * 25}%`,
            boxShadow: '0 0 12px #FFC107, 0 0 6px #FFC107',
            transform: 'rotate(45deg)',
          }}
          animate={{
            opacity: [0.4, 1, 0.4],
            scale: [1, 1.6, 1],
            boxShadow: [
              '0 0 12px #FFC107, 0 0 6px #FFC107',
              '0 0 20px #FFC107, 0 0 10px #FFC107',
              '0 0 12px #FFC107, 0 0 6px #FFC107',
            ],
          }}
          transition={{
            duration: 1.2 + Math.random() * 0.8,
            repeat: Infinity,
            delay: i * 0.15,
          }}
        />
      ))}
      
      {/* Impedance test points */}
      {[...Array(6)].map((_, i) => {
        const x = 20 + i * 15;
        const y = 50 + (i % 2) * 20;
        return (
          <div
            key={`testpoint-${i}`}
            className="absolute"
            style={{
              left: `${x}%`,
              top: `${y}%`,
            }}
          >
            {/* Test point pad */}
            <div
              className="w-2.5 h-2.5 rounded-full bg-yellow-500 relative"
              style={{
                boxShadow: '0 0 8px rgba(255, 193, 7, 0.5), inset 0 0 2px rgba(0,0,0,0.4)',
                border: '1px solid rgba(255, 193, 7, 0.3)',
              }}
            >
              {/* Center contact */}
              <div 
                className="absolute inset-0 m-auto w-1 h-1 rounded-full bg-yellow-300"
                style={{
                  boxShadow: '0 0 4px rgba(255, 193, 7, 0.8)',
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}
