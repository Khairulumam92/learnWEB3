'use client';

import React, { useEffect, useRef, useState } from 'react';

export function ParallaxBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const orb1Ref = useRef<HTMLDivElement>(null);
  const orb2Ref = useRef<HTMLDivElement>(null);
  const orb3Ref = useRef<HTMLDivElement>(null);
  const orb4Ref = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrolled = window.pageYOffset;
      const parallax = containerRef.current;
      
      // Different speeds for different layers
      if (orb1Ref.current) {
        orb1Ref.current.style.transform = `translateY(${scrolled * 0.3}px) translateX(${mousePosition.x * 0.02}px)`;
      }
      if (orb2Ref.current) {
        orb2Ref.current.style.transform = `translateY(${scrolled * 0.5}px) translateX(${mousePosition.x * -0.03}px)`;
      }
      if (orb3Ref.current) {
        orb3Ref.current.style.transform = `translateY(${scrolled * 0.4}px) translateX(${mousePosition.x * 0.025}px)`;
      }
      if (orb4Ref.current) {
        orb4Ref.current.style.transform = `translateY(${scrolled * 0.6}px) translateX(${mousePosition.x * -0.02}px)`;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX - window.innerWidth / 2) / window.innerWidth,
        y: (e.clientY - window.innerHeight / 2) / window.innerHeight,
      });
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, [mousePosition]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      {/* Enhanced Animated Gradient Orbs with different sizes and colors */}
      <div 
        ref={orb1Ref}
        className="absolute top-0 -left-4 w-[500px] h-[500px] bg-gradient-to-br from-cyan-500/30 via-blue-500/20 to-purple-500/30 rounded-full mix-blend-screen filter blur-[100px] opacity-80 animate-blob animate-glow-pulse" 
      />
      <div 
        ref={orb2Ref}
        className="absolute top-0 -right-4 w-[600px] h-[600px] bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-rose-500/30 rounded-full mix-blend-screen filter blur-[120px] opacity-70 animate-blob-float animation-delay-2000" 
      />
      <div 
        ref={orb3Ref}
        className="absolute -bottom-8 left-20 w-[450px] h-[450px] bg-gradient-to-br from-cyan-400/25 via-teal-500/25 to-emerald-500/25 rounded-full mix-blend-screen filter blur-[90px] opacity-75 animate-blob animation-delay-4000" 
      />
      <div 
        ref={orb4Ref}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-br from-violet-500/15 via-fuchsia-500/15 to-pink-500/15 rounded-full mix-blend-screen filter blur-[150px] opacity-60 animate-blob-float animation-delay-6000" 
      />
      
      {/* Enhanced Grid Pattern with gradient */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(34, 211, 238, 0.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(217, 70, 239, 0.15) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 50% at 50% 50%, black 40%, transparent 100%)',
        }}
      />
      
      {/* Radial gradient overlay for depth */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-transparent to-black/30" />
    </div>
  );
}

