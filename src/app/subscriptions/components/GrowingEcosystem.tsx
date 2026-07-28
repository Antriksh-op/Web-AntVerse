'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Section from '@/components/Section';
import styles from '../subscriptions.module.css';
import { ArrowDown } from 'lucide-react';

const milestones = [
  "Aether",
  "Veil",
  "Academy",
  "Community",
  "Future Products",
  "Your Membership"
];

export default function GrowingEcosystem() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const pathHeight = useTransform(scrollYProgress, [0.2, 0.8], ["0%", "100%"]);

  return (
    <Section style={{ zIndex: 1, position: 'relative', marginTop: '6rem' }}>
      <div className={styles.headerSection}>
        <h2 className={styles.title} style={{ fontSize: '3rem' }}>Your membership grows as AntVerse grows.</h2>
        <p className={styles.subtitle}>
          Every new product, feature, course, and innovation expands the value of your membership depending on your subscription tier.
        </p>
      </div>

      <div ref={containerRef} style={{ position: 'relative', maxWidth: '400px', margin: '4rem auto', display: 'flex', flexDirection: 'column', gap: '3rem' }}>
        {/* Animated Line */}
        <div style={{ position: 'absolute', left: '24px', top: '24px', bottom: '24px', width: '2px', background: 'rgba(255,255,255,0.1)' }}>
          <motion.div 
            style={{ 
              width: '100%', 
              height: pathHeight, 
              background: 'linear-gradient(to bottom, #00f2fe, #4facfe, #d946ef)',
              boxShadow: '0 0 15px rgba(0, 242, 254, 0.5)'
            }} 
          />
        </div>

        {milestones.map((item, index) => (
          <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '2rem', zIndex: 2 }}>
            <div style={{ 
              width: '50px', 
              height: '50px', 
              borderRadius: '50%', 
              background: index === milestones.length - 1 ? 'linear-gradient(135deg, #d946ef, #ef4444)' : 'rgba(0,0,0,0.5)',
              border: `2px solid ${index === milestones.length - 1 ? 'transparent' : 'rgba(255,255,255,0.2)'}`,
              display: 'flex', 
              justifyContent: 'center', 
              alignItems: 'center',
              boxShadow: index === milestones.length - 1 ? '0 0 20px rgba(217, 70, 239, 0.4)' : 'none',
              position: 'relative'
            }}>
              {index < milestones.length - 1 ? (
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#fff' }} />
              ) : (
                <ArrowDown size={24} color="#fff" />
              )}
            </div>
            <div style={{ 
              fontSize: index === milestones.length - 1 ? '1.5rem' : '1.2rem',
              fontWeight: index === milestones.length - 1 ? 700 : 500,
              color: index === milestones.length - 1 ? '#fff' : 'rgba(255,255,255,0.7)',
              textShadow: index === milestones.length - 1 ? '0 0 10px rgba(255,255,255,0.3)' : 'none'
            }}>
              {item}
            </div>
          </div>
        ))}
        
        {/* Infinite growth indicator */}
        <div style={{ paddingLeft: '5.5rem', marginTop: '-1rem' }}>
          <motion.div 
            animate={{ opacity: [0.3, 1, 0.3] }} 
            transition={{ repeat: Infinity, duration: 2 }}
            style={{ color: '#d946ef', fontSize: '0.9rem', letterSpacing: '2px', textTransform: 'uppercase' }}
          >
            And expanding...
          </motion.div>
        </div>
      </div>
    </Section>
  );
}
