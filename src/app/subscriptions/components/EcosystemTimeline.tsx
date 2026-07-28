'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const timelineItems = [
  { id: 'aether', name: 'Aether', desc: 'The fastest engine.' },
  { id: 'veil', name: 'Veil', desc: 'Absolute privacy.' },
  { id: 'dinox', name: 'DinoX', desc: 'Security unleashed.' },
  { id: 'future', name: 'Future Products', desc: 'Constantly expanding.' },
  { id: 'sub', name: 'Your Subscription', desc: 'Everything unlocked.', highlight: true }
];

export default function EcosystemTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center']
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ['0%', '100%']);

  return (
    <section 
      ref={containerRef}
      style={{
        position: 'relative',
        padding: '8rem 2rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        zIndex: 1
      }}
    >
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{
          fontSize: 'clamp(2rem, 4vw, 3rem)',
          fontWeight: 600,
          marginBottom: '1rem'
        }}>
          More than software.<br />
          <span style={{ color: 'var(--accent-blue)' }}>An ecosystem.</span>
        </h2>
      </div>

      <div style={{
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '4rem',
        padding: '2rem 0'
      }}>
        {/* Background Line */}
        <div style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: '50%',
          width: '2px',
          background: 'rgba(255, 255, 255, 0.1)',
          transform: 'translateX(-50%)',
          zIndex: 0
        }} />

        {/* Animated Glowing Line */}
        <motion.div style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          width: '2px',
          background: 'linear-gradient(to bottom, #00f2fe, #4facfe)',
          transform: 'translateX(-50%)',
          height: lineHeight,
          boxShadow: '0 0 15px rgba(79, 172, 254, 0.8)',
          zIndex: 1,
          transformOrigin: 'top'
        }} />

        {timelineItems.map((item, index) => {
          // Calculate when this item should light up based on scroll progress
          const start = index * (1 / (timelineItems.length - 1)) - 0.1;
          const opacity = useTransform(scrollYProgress, [start, start + 0.1], [0.3, 1]);
          const scale = useTransform(scrollYProgress, [start, start + 0.1], [0.8, 1.1]);
          
          return (
            <div key={item.id} style={{
              display: 'flex',
              flexDirection: index % 2 === 0 ? 'row' : 'row-reverse',
              alignItems: 'center',
              width: '100%',
              maxWidth: '600px',
              justifyContent: 'center',
              position: 'relative',
              zIndex: 2
            }}>
              <div style={{ width: '45%', textAlign: index % 2 === 0 ? 'right' : 'left', padding: '0 2rem' }}>
                <motion.div style={{ opacity }}>
                  <h3 style={{ 
                    fontSize: '1.5rem', 
                    fontWeight: 600, 
                    margin: 0,
                    color: item.highlight ? 'var(--accent-blue)' : '#fff'
                  }}>
                    {item.name}
                  </h3>
                  <p style={{ color: 'rgba(255, 255, 255, 0.5)', margin: '0.5rem 0 0 0' }}>{item.desc}</p>
                </motion.div>
              </div>

              <div style={{ 
                width: '10%', 
                display: 'flex', 
                justifyContent: 'center', 
                alignItems: 'center' 
              }}>
                <motion.div 
                  style={{
                    width: '20px',
                    height: '20px',
                    borderRadius: '50%',
                    background: item.highlight ? 'var(--accent-blue)' : '#000',
                    border: `2px solid ${item.highlight ? 'transparent' : 'var(--accent-blue)'}`,
                    boxShadow: '0 0 20px rgba(79, 172, 254, 0.5)',
                    scale,
                    opacity
                  }}
                />
              </div>

              <div style={{ width: '45%' }} />
            </div>
          );
        })}
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
        style={{
          marginTop: '6rem',
          maxWidth: '600px',
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.7)',
          fontSize: '1.1rem',
          lineHeight: 1.6
        }}
      >
        <p>Every new product expands AntVerse.</p>
        <p>Your subscription grows alongside the ecosystem, unlocking more value over time.</p>
      </motion.div>
    </section>
  );
}
