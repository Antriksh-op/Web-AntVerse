'use client';

import React, { useRef, useState } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import clsx from 'clsx';

interface MagneticButtonProps extends HTMLMotionProps<"button"> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'glass';
  className?: string;
}

export default function MagneticButton({ 
  children, 
  variant = 'primary', 
  className,
  ...props 
}: MagneticButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current) return;
    const { clientX, clientY } = e;
    const { left, top, width, height } = buttonRef.current.getBoundingClientRect();
    const x = (clientX - (left + width / 2)) * 0.2;
    const y = (clientY - (top + height / 2)) * 0.2;
    setPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = {
    padding: '0.75rem 1.5rem',
    borderRadius: '30px',
    fontWeight: 600,
    fontSize: '1rem',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background 0.3s ease, color 0.3s ease, box-shadow 0.3s ease',
    position: 'relative' as const,
    overflow: 'hidden',
  };

  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          background: 'var(--text-primary)',
          color: 'var(--bg-primary)',
          border: 'none',
        };
      case 'secondary':
        return {
          background: 'transparent',
          color: 'var(--text-primary)',
          border: '1px solid var(--text-primary)',
        };
      case 'glass':
        return {
          background: 'var(--glass-bg)',
          color: 'var(--text-primary)',
          border: '1px solid var(--glass-border)',
          backdropFilter: 'var(--glass-blur)',
          boxShadow: 'var(--glass-shadow)',
        };
    }
  };

  return (
    <motion.button
      ref={buttonRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 150, damping: 15, mass: 0.1 }}
      className={clsx(className)}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      {...props}
      style={{ ...baseStyles, ...getVariantStyles(), ...(props.style as React.CSSProperties) }}
    >
      <span style={{ position: 'relative', zIndex: 2 }}>{children}</span>
    </motion.button>
  );
}
