import React from 'react';

const LogoConcept4 = () => {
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
          <linearGradient id="holographicGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FF00CC" />
            <stop offset="50%" stopColor="#333399" />
            <stop offset="100%" stopColor="#00CCFF" />
          </linearGradient>
          
          <filter id="glow4" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Squircle Container - Dark to make the holographic pop, or maybe transparent? 
            Prompt says "The phone outline is white or very light gray."
            Let's put it on a dark background for contrast in the app, but the logo itself is the phone.
        */}
        
        {/* Phone Outline */}
        <rect
          x="85"
          y="40"
          width="130"
          height="220"
          rx="20"
          stroke="white"
          strokeWidth="6"
          fill="none"
        />
        
        {/* Screen Area (Mask for vortex) */}
        <mask id="screenMask">
             <rect x="91" y="46" width="118" height="208" rx="16" fill="white" />
        </mask>

        {/* Inner Vortex */}
        <g mask="url(#screenMask)">
            {/* Background of screen - dark void */}
            <rect x="91" y="46" width="118" height="208" rx="16" fill="#0a0a0a" />
            
            {/* Swirling Waves */}
            <g transform="translate(150, 150)" filter="url(#glow4)">
                {/* Wave 1 */}
                <path
                    d="M -60 -80 Q 0 -20 60 -80 T 60 80 Q 0 20 -60 80 T -60 -80"
                    fill="url(#holographicGradient)"
                    opacity="0.8"
                    transform="rotate(45)"
                />
                
                {/* Wave 2 */}
                 <path
                    d="M -60 -80 Q 0 -20 60 -80 T 60 80 Q 0 20 -60 80 T -60 -80"
                    fill="url(#holographicGradient)"
                    opacity="0.8"
                    transform="rotate(-45) scale(0.8)"
                    style={{mixBlendMode: 'screen'}}
                />
                
                {/* Central Portal Core */}
                <circle cx="0" cy="0" r="20" fill="white" opacity="0.9" filter="url(#glow4)" />
            </g>
        </g>
        
        {/* Phone Details */}
        {/* Notch/Camera */}
        <path d="M 135 55 H 165" stroke="white" strokeWidth="4" strokeLinecap="round" />
        {/* Home Indicator */}
        <path d="M 130 245 H 170" stroke="white" strokeWidth="4" strokeLinecap="round" opacity="0.5" />

      </svg>
    </div>
  );
};

export default LogoConcept4;
