'use client';

import React from 'react';
import { motion } from 'framer-motion';

export default function PricingTransition() {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '150px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      overflow: 'hidden',
      zIndex: 1
    }}>
      <motion.div 
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          width: '80%',
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.5), transparent)',
          boxShadow: '0 0 20px rgba(79, 172, 254, 0.8)'
        }}
      />
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.5 }}
        style={{
          position: 'absolute',
          color: 'var(--accent-blue)',
          fontSize: '0.8rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          background: 'var(--bg-primary)',
          padding: '0 1rem'
        }}
      >
        Choose Your Plan
      </motion.div>
    </div>
  );
}
