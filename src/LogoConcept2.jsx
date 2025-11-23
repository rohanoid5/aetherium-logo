import React from 'react';

const LogoConcept2 = () => {
  return (
    <div className="logo-container">
      <svg
        width="300"
        height="300"
        viewBox="0 0 300 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <filter id="neonGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Squircle Container - Midnight Blue */}
        <rect
          x="20"
          y="20"
          width="260"
          height="260"
          rx="60"
          fill="#0F2027"
        />

        {/* Circular Cloud / Aura */}
        <circle cx="150" cy="150" r="90" fill="rgba(57, 255, 20, 0.05)" />
        <circle cx="150" cy="150" r="70" stroke="#39FF14" strokeWidth="0.5" strokeOpacity="0.2" strokeDasharray="4 4" />

        {/* Wireframe Droid Head */}
        <g transform="translate(150, 160)" filter="url(#neonGlow)">
            {/* Head Shape (Half Circle) */}
            <path
              d="M -60 0 A 60 60 0 0 1 60 0"
              stroke="#39FF14"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
            
            {/* Grid/Wireframe lines on head */}
            <path d="M -40 -45 L 40 -45" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M 0 -60 L 0 0" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.5" />
            <path d="M -30 0 L -30 -50" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.3" />
            <path d="M 30 0 L 30 -50" stroke="#39FF14" strokeWidth="1" strokeOpacity="0.3" />

            {/* Eyes */}
            <circle cx="-25" cy="-25" r="4" fill="#39FF14" />
            <circle cx="25" cy="-25" r="4" fill="#39FF14" />

            {/* Antennas */}
            <line x1="-40" y1="-50" x2="-55" y2="-75" stroke="#39FF14" strokeWidth="3" strokeLinecap="round" />
            <line x1="40" y1="-50" x2="55" y2="-75" stroke="#39FF14" strokeWidth="3" strokeLinecap="round" />
            
            {/* Connection Nodes on Antennas */}
            <circle cx="-55" cy="-75" r="3" fill="#39FF14" />
            <circle cx="55" cy="-75" r="3" fill="#39FF14" />
            
            {/* Base Line (Neck/Connection) */}
            <line x1="-60" y1="0" x2="60" y2="0" stroke="#39FF14" strokeWidth="3" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
};

export default LogoConcept2;
