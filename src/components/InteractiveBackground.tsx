'use client';

import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function InteractiveBackground() {
  const [isTyping, setIsTyping] = useState(false);

  // Springs for smooth, physics-based movement that trails behind the mouse
  const springConfig = { damping: 25, stiffness: 100, mass: 1 };
  const mouseX = useSpring(0, springConfig);
  const mouseY = useSpring(0, springConfig);

  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined') return;

    // Start near the center
    mouseX.set(0);
    mouseY.set(0);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize to center 0,0 so the orb follows the cursor
      // We subtract half width/height so that 0,0 is the center of the screen
      mouseX.set(e.clientX - window.innerWidth / 2);
      mouseY.set(e.clientY - window.innerHeight / 2);
    };

    let typingTimeout: NodeJS.Timeout;
    const handleKeyDown = () => {
      setIsTyping(true);
      clearTimeout(typingTimeout);
      // Revert after 300ms of no typing
      typingTimeout = setTimeout(() => setIsTyping(false), 300);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('keydown', handleKeyDown);
      clearTimeout(typingTimeout);
    };
  }, [mouseX, mouseY]);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: 0, // Behind everything
      overflow: 'hidden',
      pointerEvents: 'none'
    }}>
      {/* Subtle grid background to add depth */}
      <div style={{
        position: 'absolute',
        inset: 0,
        backgroundImage: 'radial-gradient(rgba(255, 255, 255, 0.05) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
        opacity: 0.6,
      }} />

      {/* Mouse following glow orb */}
      <motion.div
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          width: '700px',
          height: '700px',
          marginLeft: '-350px', // center offset
          marginTop: '-350px', // center offset
          background: 'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, rgba(138, 43, 226, 0.15) 40%, rgba(0,0,0,0) 70%)',
          borderRadius: '50%',
          filter: 'blur(80px)',
          x: mouseX,
          y: mouseY,
        }}
        animate={{
          scale: isTyping ? 1.3 : 1,
          opacity: isTyping ? 0.9 : 0.6,
        }}
        transition={{
          scale: { type: 'spring', damping: 15 },
          opacity: { duration: 0.2 }
        }}
      />
    </div>
  );
}
