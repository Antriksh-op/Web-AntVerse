'use client';

import React, { useState, useEffect } from 'react';
import Section from '@/components/Section';
import MagneticButton from '@/components/MagneticButton';
import styles from '@/app/page.module.css';
import { motion, Variants } from 'framer-motion';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';

const sentence: Variants = {
  hidden: { opacity: 1 },
  visible: {
    opacity: 1,
    transition: {
      delayChildren: 0.2,
      staggerChildren: 0.5,
    },
  },
};

const word: Variants = {
  hidden: { opacity: 0, y: 15, filter: 'blur(20px)' },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 1.8,
      ease: [0.22, 1, 0.36, 1], // Custom cinematic ease-out
    },
  },
};

export default function HeroSection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  return (
    <>
      <Section id="hero" className={styles.heroSection}>
        <div className={styles.heroContent}>
          <motion.h1 
            className={styles.heroTitle}
            variants={sentence}
            initial="hidden"
            animate="visible"
          >
            <motion.span variants={word} style={{ display: 'inline-block' }}>Imagine.</motion.span> <br />
            <motion.span variants={word} className={styles.heroTextGradient} style={{ display: 'inline-block' }}>Build.</motion.span> <br />
            <motion.span variants={word} style={{ display: 'inline-block' }}>Evolve.</motion.span>
          </motion.h1>
          
          <motion.p 
            className={styles.heroSubtitle}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            Not just tools. Experiences. Welcome to a singular ecosystem crafted for those who demand more.
          </motion.p>
          
          <motion.div 
            className={styles.heroActions}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 2.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="/products" style={{ display: 'inline-block' }}>
              <MagneticButton variant="primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                Explore Products
              </MagneticButton>
            </Link>
            <MagneticButton variant="glass" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Philosophy
            </MagneticButton>
          </motion.div>
        </div>
      </Section>
      
      {/* Call to Action - Moved to bottom in main page, but extracted here for auth logic */}
      {/* Wait, CTA is at the bottom of the page. It makes sense to extract it into a separate CTA component or just keep it here if it's reused. 
          I will extract it as a CtaSection component below. */}
    </>
  );
}
