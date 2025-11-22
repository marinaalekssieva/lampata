import React from 'react';

interface LogoProps {
  className?: string;
}

const Logo: React.FC<LogoProps> = ({ className = "w-32 h-auto" }) => (
  <svg 
    viewBox="0 0 300 200" 
    className={className} 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Лампата Logo"
  >
    {/* Upper Arc (The Lamp Shade/Light) */}
    <path d="M50 80 Q 150 10 250 80" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    
    {/* Text - Centered inside the 'bulb' space */}
    <text 
      x="150" 
      y="115" 
      textAnchor="middle" 
      fontFamily="'Playfair Display', serif" 
      fontSize="42" 
      fill="currentColor" 
      className="font-serif tracking-wide"
      style={{ fontStyle: 'italic' }}
    >
      Лампата
    </text>

    {/* Bulb Body (Outline below text) */}
    {/* Left Side Curve */}
    <path d="M100 130 Q 100 165 125 180" stroke="currentColor" strokeWidth="2" fill="none" />
    {/* Right Side Curve */}
    <path d="M200 130 Q 200 165 175 180" stroke="currentColor" strokeWidth="2" fill="none" />
    
    {/* Base / Screw Threads */}
    <line x1="125" y1="180" x2="175" y2="180" stroke="currentColor" strokeWidth="2" />
    <line x1="128" y1="186" x2="172" y2="186" stroke="currentColor" strokeWidth="2" />
    <line x1="132" y1="192" x2="168" y2="192" stroke="currentColor" strokeWidth="2" />
    
    {/* Bottom Contact */}
    <path d="M135 192 Q 150 200 165 192" stroke="currentColor" strokeWidth="2" fill="none" />
  </svg>
);

export default Logo;