'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';

const techs = [
  "Electron",
  "React",
  "Supabase",
  "Gemini AI",
  "Persistent Memory",
  "PDF Intelligence",
  "Subscription Engine",
  "Windows Native Experience",
  "Glass UI",
  "Modern Architecture"
];

export default function UnderTheHood() {
  return (
    <div className={styles.section}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Under The Hood</h2>
        <p className={styles.subtitle}>
          The advanced technology stack powering your invisible companion.
        </p>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center', maxWidth: '900px', margin: '0 auto' }}>
        {techs.map((tech, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            whileHover={{ scale: 1.05, borderColor: 'rgba(16, 185, 129, 0.4)', backgroundColor: 'rgba(0,20,20,0.6)' }}
            transition={{ duration: 0.5, delay: idx * 0.05, ease: 'easeOut' }}
            className={styles.glassPanel}
            style={{ 
              padding: '1rem 2rem', 
              fontSize: '1.1rem',
              fontWeight: 500,
              color: 'rgba(255,255,255,0.8)',
              cursor: 'default'
            }}
          >
            {tech}
          </motion.div>
        ))}
      </div>
    </div>
  );
}
