'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Globe, History, LayoutGrid, Brain, AppWindow, Palette } from 'lucide-react';
import styles from '../flux.module.css';

const features = [
  {
    id: 1,
    title: 'Universal Support',
    description: 'Live conversions for over 160+ global fiat currencies alongside major cryptos (BTC, ETH, SOL).',
    icon: <Globe size={24} color="#8b5cf6" />,
    className: styles.bentoItemLarge,
  },
  {
    id: 2,
    title: 'The "Time Machine"',
    description: 'Instantly fetch historical conversion rates stretching all the way back to 1999.',
    icon: <History size={24} color="#ec4899" />,
    className: styles.bentoItemMedium,
  },
  {
    id: 3,
    title: 'Multi-Currency Compare Grid',
    description: 'Pin your favorite currencies and watch conversions calculate across all of them simultaneously in real-time.',
    icon: <LayoutGrid size={24} color="#10b981" />,
    className: styles.bentoItemMedium,
  },
  {
    id: 4,
    title: 'AI Market Insights',
    description: 'A built-in AI engine that analyzes 30-day patterns and crypto volatility to give you context-aware advice on whether it\'s a good time to convert.',
    icon: <Brain size={24} color="#f59e0b" />,
    className: styles.bentoItemLarge,
  },
  {
    id: 5,
    title: 'Mini-Widget Mode',
    description: 'Collapse the app into a sleek, distraction-free widget that stays pinned above all other windows while you work or trade.',
    icon: <AppWindow size={24} color="#3b82f6" />,
    className: styles.bentoItemMedium,
  },
  {
    id: 6,
    title: 'Dynamic Neon Themes',
    description: 'Users can hot-swap the app\'s glowing glass aesthetic and enjoy premium, procedurally-synthesized UI sound effects.',
    icon: <Palette size={24} color="#ef4444" />,
    className: styles.bentoItemMedium,
  }
];

export default function FeatureGrid() {
  return (
    <section id="features" className={styles.section} style={{ paddingTop: '2rem' }}>
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1rem' }}>Engineered for Perfection</h2>
          <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.125rem', maxWidth: '600px', margin: '0 auto' }}>
            Flux isn't just a tool; it's a completely reimagined experience of interacting with global markets.
          </p>
        </div>

        <div className={styles.bentoGrid}>
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              className={`${styles.glassCard} ${feature.className}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className={styles.cardIconWrapper}>
                {feature.icon}
              </div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
