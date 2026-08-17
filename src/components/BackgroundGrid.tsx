import React, { useEffect, useState } from 'react';
import type { Theme } from '../App';

export default function BackgroundGrid({ theme = 'lime' }: { theme?: Theme }) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030303]">
      {/* Noise overlay */}
      <div 
        className="absolute inset-0 opacity-[0.04] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Subtle radial glow to enhance dark theme depth */}
      <div className={`absolute inset-0 transition-colors duration-1000 ${theme === 'cyan' ? 'bg-[radial-gradient(circle_at_50%_-20%,rgba(34,211,238,0.06),transparent_65%)]' : 'bg-[radial-gradient(circle_at_50%_-20%,rgba(132,204,22,0.05),transparent_65%)]'}`} />
      
      {/* Interactive mouse radial spotlight - subtle hover feedback */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40 hidden md:block"
        style={{
          background: `radial-gradient(600px circle at ${mousePosition.x}px ${mousePosition.y}px, ${theme === 'cyan' ? 'rgba(34,211,238,0.05)' : 'rgba(255,255,255,0.03)'}, transparent 80%)`
        }}
      />
    </div>
  );
}
