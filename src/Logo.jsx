import React from 'react';

const Logo = () => {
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
          <linearGradient id="deepSpaceGradient" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#4A00E0" />
            <stop offset="50%" stopColor="#8E2DE2" />
            <stop offset="100%" stopColor="#00F260" />
          </linearGradient>
          
          <filter id="subtleShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" />
            <feOffset dx="0" dy="4" result="offsetblur" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.2" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Squircle Container */}
        <rect
          x="20"
          y="20"
          width="260"
          height="260"
          rx="60"
          fill="white"
          filter="url(#subtleShadow)"
        />

        {/* The Ethereal 'A' */}
        <g transform="translate(150, 150) scale(0.8) translate(-150, -150)">
            {/* Left Swoosh */}
            <path
              d="M 80 250 C 80 250, 120 150, 150 50"
              stroke="url(#deepSpaceGradient)"
              strokeWidth="25"
              strokeLinecap="round"
              fill="none"
            />
            
            {/* Right Swoosh */}
            <path
              d="M 220 250 C 220 250, 180 150, 150 50"
              stroke="url(#deepSpaceGradient)"
              strokeWidth="25"
              strokeLinecap="round"
              fill="none"
            />
        </g>
      </svg>
    </div>
  );
};

export default Logo;
