'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Cpu } from 'lucide-react';
import styles from '../aether.module.css';

export default function AetherCTA() {
  return (
    <section className={styles.ctaSection}>
      {/* Chrome line accent */}
      <div className={styles.ctaLine} />

      <motion.div
        className={styles.ctaCard}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      >
        {/* Corner chrome accents */}
        <span className={`${styles.corner} ${styles.cornerTL}`} />
        <span className={`${styles.corner} ${styles.cornerTR}`} />
        <span className={`${styles.corner} ${styles.cornerBL}`} />
        <span className={`${styles.corner} ${styles.cornerBR}`} />

        <div className={styles.ctaInner}>
          <p className={styles.ctaLabel}>Join the Waitlist</p>
          <h2 className={styles.ctaTitle}>
            A New Era of Browsing
            <br />
            <span className={styles.heroChrome}>Is Almost Here.</span>
          </h2>
          <p className={styles.ctaSub}>
            Aether is under active development. The web is about to get a lot smarter, faster, and more private.
          </p>

          <div className={styles.ctaActions}>
            <button
              className={styles.primaryBtn}
              onClick={() => alert('Waitlist coming soon! Stay tuned to AntVerse.')}
            >
              <Cpu size={20} />
              <span>Notify Me</span>
              <ArrowRight size={18} />
            </button>
          </div>

          {/* Spec strip */}
          <div className={styles.specStrip}>
            {[
              ['Platform', 'Windows 11 / 10 (64-bit)'],
              ['Engine', 'Chromium (Blink)'],
              ['AI', 'Google Gemini API'],
              ['Extensions', 'Full Chrome Web Store'],
            ].map(([k, v]) => (
              <div key={k} className={styles.specItem}>
                <span className={styles.specKey}>{k}</span>
                <span className={styles.specVal}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
