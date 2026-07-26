'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function AmbientBackground() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      zIndex: -1,
      overflow: 'hidden',
      pointerEvents: 'none',
    }}>
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          x: ['0%', '5%', '0%'],
          y: ['0%', '10%', '0%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
        }}
        style={{
          position: 'absolute',
          top: '-10%',
          left: '-10%',
          width: '60vw',
          height: '60vw',
          background: 'radial-gradient(circle, var(--ambient-glow-1) 0%, transparent 60%)',
          filter: 'blur(100px)',
        }}
      />
      <motion.div
        animate={{
          scale: [1, 1.3, 1],
          x: ['0%', '-5%', '0%'],
          y: ['0%', '-10%', '0%'],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          repeatType: 'reverse',
          ease: 'easeInOut',
          delay: 2,
        }}
        style={{
          position: 'absolute',
          bottom: '-10%',
          right: '-10%',
          width: '70vw',
          height: '70vw',
          background: 'radial-gradient(circle, var(--ambient-glow-2) 0%, transparent 60%)',
          filter: 'blur(120px)',
        }}
      />
    </div>
  );
}
