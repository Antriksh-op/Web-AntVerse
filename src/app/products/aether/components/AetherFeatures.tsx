'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Shield, Eye, Sparkles, Layout, Globe } from 'lucide-react';
import styles from '../aether.module.css';

const features = [
  {
    icon: <Eye size={28} />,
    title: 'Cleanest Browser',
    description: 'A minimalist UI that fades into the background. No chrome clutter—just your content.',
    accent: '#a8c0e8',
    wide: true,
  },
  {
    icon: <Shield size={28} />,
    title: 'Privacy First',
    description: 'Advanced tracker blocking and fingerprinting protection on by default. Your data never leaves your device.',
    accent: '#7098d8',
  },
  {
    icon: <Sparkles size={28} />,
    title: 'Aether AI',
    description: 'Powered by Gemini API. Highlight to summarize, translate or explain anything — right inside the browser.',
    accent: '#90b8f0',
    wide: true,
  },
  {
    icon: <Zap size={28} />,
    title: 'Blazing Performance',
    description: 'Optimized Chromium core. Launches instantly. Renders without breaking a sweat.',
    accent: '#b0caf8',
  },
  {
    icon: <Layout size={28} />,
    title: 'Tab Workspaces',
    description: 'Organize tabs into work, personal, and research spaces. Switch contexts instantly.',
    accent: '#8aaedc',
  },
  {
    icon: <Globe size={28} />,
    title: 'Ecosystem Sync',
    description: 'Bookmarks, history, passwords — synced across devices with end-to-end encryption.',
    accent: '#9ab8e8',
    wide: true,
  },
];

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.16, 1, 0.3, 1] as [number, number, number, number],
    },
  }),
};

export default function AetherFeatures() {
  return (
    <section id="aether-features" className={styles.featuresSection}>
      <motion.div
        className={styles.featuresHeader}
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7 }}
      >
        <p className={styles.featuresLabel}>Engineered for Clarity</p>
        <h2 className={styles.featuresTitle}>
          Every Feature, <span className={styles.heroChrome}>Obsessively Refined.</span>
        </h2>
        <p className={styles.featuresSub}>
          Aether isn&apos;t just another Chromium fork. It&apos;s a rethinking of what a browser can be.
        </p>
      </motion.div>

      <div className={styles.bentoGrid}>
        {features.map((feat, i) => (
          <motion.div
            key={feat.title}
            className={`${styles.bentoCard} ${feat.wide ? styles.bentoWide : ''}`}
            variants={cardVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            custom={i}
            whileHover={{ y: -6, scale: 1.015 }}
            transition={{ type: 'spring', stiffness: 350, damping: 25 }}
          >
            {/* Card inner glow */}
            <div
              className={styles.cardGlow}
              style={{ '--card-accent': feat.accent } as React.CSSProperties}
            />

            <div className={styles.cardIconWrap} style={{ color: feat.accent }}>
              {feat.icon}
            </div>
            <h3 className={styles.cardTitle}>{feat.title}</h3>
            <p className={styles.cardDesc}>{feat.description}</p>

            {/* Shimmer line on bottom */}
            <div className={styles.cardShimmer} style={{ background: `linear-gradient(90deg, transparent, ${feat.accent}33, transparent)` }} />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
