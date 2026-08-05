'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, Cpu } from 'lucide-react';
import styles from '../aether.module.css';
import Image from 'next/image';

export default function AetherHero() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <section className={styles.hero}>
      {/* Chrome grid lines - decorative */}
      <div className={styles.gridOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className={styles.heroBadge}
        >
          <span className={styles.badgeDot} />
          Under Active Development
        </motion.div>

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={styles.logoWrapper}
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className={styles.logoFloater}
          >
            <Image
              src="/images/logos/aether.png"
              alt="Aether Browser Logo"
              width={360}
              height={360}
              style={{ objectFit: 'contain', filter: 'drop-shadow(0 0 40px rgba(140,180,255,0.5)) drop-shadow(0 0 80px rgba(100,140,220,0.3))', pointerEvents: 'none' }}
              priority
              draggable={false}
            />
          </motion.div>
          {/* Glow ring */}
          <div className={styles.logoRing} />
          <div className={styles.logoRing2} />
        </motion.div>

        {/* Headline */}
        <motion.h1
          className={styles.heroTitle}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          The Browser the
          <br />
          <span className={styles.heroChrome}>Web Deserves.</span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          className={styles.heroSub}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Aether is a next-generation browser built on speed, radical privacy, and AI so seamlessly integrated,
          it feels like the web learned to think alongside you.
        </motion.p>

        {/* Stat pills */}
        <motion.div
          className={styles.statRow}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          {[
            { val: 'Chromium', label: 'Engine' },
            { val: 'Gemini AI', label: 'Built-in' },
            { val: '160+', label: 'Extensions Supported' },
            { val: 'Zero', label: 'Tracking' },
          ].map((stat) => (
            <div key={stat.label} className={styles.statPill}>
              <span className={styles.statVal}>{stat.val}</span>
              <span className={styles.statLabel}>{stat.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          className={styles.heroCta}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <button
            className={styles.primaryBtn}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onClick={() => alert('Aether is currently under development. Stay tuned!')}
          >
            <Cpu size={20} />
            <span>Coming Soon</span>
            <motion.span
              animate={{ x: isHovered ? 4 : 0 }}
              transition={{ type: 'spring', stiffness: 400 }}
            >
              <ArrowRight size={18} />
            </motion.span>
          </button>

          <button
            className={styles.secondaryBtn}
            onClick={() => document.getElementById('aether-features')?.scrollIntoView({ behavior: 'smooth' })}
          >
            Explore Features
          </button>
        </motion.div>
      </div>

      {/* Scroll hint */}
      <motion.div
        className={styles.scrollHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className={styles.scrollDot}
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        />
      </motion.div>
    </section>
  );
}
