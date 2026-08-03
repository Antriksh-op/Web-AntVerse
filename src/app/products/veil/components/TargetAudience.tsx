'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';

const audiences = [
  "Developers",
  "Engineers",
  "Students",
  "Designers",
  "Researchers",
  "Privacy-conscious Professionals"
];

export default function TargetAudience() {
  return (
    <div className={styles.section} style={{ paddingTop: '4rem' }}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Who Is Veil For?</h2>
        <p className={styles.subtitle}>
          Engineered for those who require absolute focus and uncompromising privacy.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', maxWidth: '1000px', margin: '0 auto' }}>
        {audiences.map((aud, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.6, delay: idx * 0.1, ease: 'easeOut' }}
            className={styles.glassPanel}
            style={{ 
              padding: '2rem', 
              textAlign: 'center',
              fontSize: '1.25rem',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.9)',
              cursor: 'default',
              transition: 'all 0.3s ease'
            }}
            whileHover={{ y: -5, backgroundColor: 'rgba(16, 185, 129, 0.1)' }}
          >
            {aud}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
