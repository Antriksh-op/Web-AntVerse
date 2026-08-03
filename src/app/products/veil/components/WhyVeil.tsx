'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';

export default function WhyVeil() {
  return (
    <div className={styles.section} style={{ padding: '8rem 2rem', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{ maxWidth: '800px', margin: '0 auto' }}
      >
        <h2 style={{ fontSize: '3.5rem', fontWeight: 800, marginBottom: '2rem', letterSpacing: '-0.03em', lineHeight: 1.2 }}>
          Privacy isn't a feature.<br />
          <span className={styles.veilTextAccent}>It's the foundation.</span>
        </h2>
        
        <p style={{ fontSize: '1.25rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.7)' }}>
          Traditional AI assistants constantly demand attention. Veil was designed differently.
        </p>
        <p style={{ fontSize: '1.25rem', lineHeight: 1.8, color: 'rgba(255,255,255,0.7)', marginTop: '1.5rem' }}>
          It quietly exists within your desktop environment, giving you instant access to powerful AI whenever you need it while minimizing unnecessary distraction.
        </p>
      </motion.div>
    </div>
  );
}
