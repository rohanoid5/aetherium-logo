import React from 'react';

const LogoConcept3 = () => {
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
          <filter id="softShadow3" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="2" />
            <feOffset dx="0" dy="2" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Squircle Container - White */}
        <rect
          x="20"
          y="20"
          width="260"
          height="260"
          rx="60"
          fill="#FFFFFF"
          filter="url(#softShadow3)"
        />

        <g transform="translate(150, 150)">
             {/* 
                We want a central triangular negative space (upward arrow).
                Shapes:
                1. Bottom: Screen (Blue)
                2. Top-Right: Cloud (Purple)
                3. Top-Left: Antenna (Green)
             */}

             {/* Bottom Shape: Screen (Electric Blue) */}
             {/* A rounded rectangle that pushes up into the center */}
             <path
                d="M -50 50 H 50 A 15 15 0 0 1 65 65 V 95 A 15 15 0 0 1 50 110 H -50 A 15 15 0 0 1 -65 95 V 65 A 15 15 0 0 1 -50 50 Z"
                fill="#2D9CDB"
             />
             {/* Connecting part to center */}
             <path
                d="M -25 60 L 0 10 L 25 60 Z"
                fill="#2D9CDB"
                stroke="#2D9CDB"
                strokeWidth="20"
                strokeLinejoin="round"
             />

             {/* Top Left: Antenna (Teal Green) */}
             {/* Curved shape coming from top left */}
             <path
                d="M -30 0 L -80 -70"
                stroke="#27AE60"
                strokeWidth="35"
                strokeLinecap="round"
             />
             <circle cx="-80" cy="-70" r="17.5" fill="#27AE60" />

             {/* Top Right: Cloud (Bright Purple) */}
             {/* Cloud puff shape coming from top right */}
             <path
                d="M 30 0 L 80 -60"
                stroke="#9B51E0"
                strokeWidth="35"
                strokeLinecap="round"
             />
             <circle cx="80" cy="-60" r="25" fill="#9B51E0" />
             <circle cx="100" cy="-40" r="20" fill="#9B51E0" />
             
             {/* Central Negative Space Mask/Overlay */}
             {/* This triangle sits on top to create the "arrow" look by hiding the convergence */}
             <path
                d="M 0 -10 L 15 20 H -15 Z"
                fill="#FFFFFF"
             />
        </g>
      </svg>
    </div>
  );
};

export default LogoConcept3;
