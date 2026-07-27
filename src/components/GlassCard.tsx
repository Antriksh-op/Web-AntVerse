'use client';

import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  style?: React.CSSProperties;
}

export default function GlassCard({ children, className, hoverEffect = true, style }: GlassCardProps) {
  return (
    <motion.div
      className={clsx('glass-panel', className)}
      whileHover={hoverEffect ? { y: -5, scale: 1.01 } : {}}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      style={{ overflow: 'hidden', ...style }}
    >
      <div style={{ position: 'relative', zIndex: 1, padding: '2rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
        {children}
      </div>
      {hoverEffect && (
        <motion.div
          className="hover-glow"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 0%, rgba(255,255,255,0.1), transparent 70%)',
            pointerEvents: 'none',
            zIndex: 0,
          }}
        />
      )}
    </motion.div>
  );
}
