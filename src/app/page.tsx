'use client';

import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './page.module.css';
import { ArrowRight, Code, Zap } from 'lucide-react';
import { motion, Variants } from 'framer-motion';
import { createClient } from '@/utils/supabase/client';
import { useState, useEffect } from 'react';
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

export default function Home() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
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
            <MagneticButton variant="primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Explore Products
            </MagneticButton>
            <MagneticButton variant="glass" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
              Philosophy
            </MagneticButton>
          </motion.div>
        </div>
      </Section>

      {/* Featured Products */}
      <Section id="featured" className={styles.featuredSection}>
        <h2 className={styles.sectionTitle}>Featured Innovations</h2>
        <p className={styles.sectionSubtitle}>Discover the latest tools crafted for performance and elegance.</p>
        
        <div className={styles.productGrid}>
          <GlassCard className={styles.productCard}>
            <div className={styles.productIconWrapper}>
              <Zap className={styles.productIcon} />
            </div>
            <h3 className={styles.productTitle}>Aether</h3>
            <p className={styles.productDescription}>
              A next-generation browser built on the principles of speed, privacy, and minimalist design.
            </p>
            <div className={styles.productActions}>
              <MagneticButton variant="primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.95rem' }}>
                Download
              </MagneticButton>
              <button className={styles.textLink}>
                Learn More <ArrowRight size={16} />
              </button>
            </div>
          </GlassCard>

          <GlassCard className={styles.productCard}>
            <div className={styles.productIconWrapper}>
              <Code className={styles.productIcon} />
            </div>
            <h3 className={styles.productTitle}>Veil</h3>
            <p className={styles.productDescription}>
              Advanced privacy tools and utilities for developers. Control your data footprint effortlessly.
            </p>
            <div className={styles.productActions}>
              <MagneticButton variant="primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.95rem' }}>
                Try Beta
              </MagneticButton>
              <button className={styles.textLink}>
                Learn More <ArrowRight size={16} />
              </button>
            </div>
          </GlassCard>
        </div>
      </Section>

      {/* Developer Philosophy */}
      <Section id="philosophy" className={styles.philosophySection}>
        <GlassCard hoverEffect={false} className={styles.philosophyCard}>
          <h2 className={styles.sectionTitle} style={{ textAlign: 'left', marginBottom: '1.5rem' }}>
            The Philosophy
          </h2>
          <div className={styles.philosophyGrid}>
            <div className={styles.philosophyItem}>
              <h3>Premium Craftsmanship</h3>
              <p>Every product starts as an idea. Every idea becomes software. Every product continuously evolves. We don't believe in minimum viable products; we believe in premium experiences from day one.</p>
            </div>
            <div className={styles.philosophyItem}>
              <h3>Performance First</h3>
              <p>Animations should feel smooth. We do not sacrifice responsiveness. Using performant techniques and maintaining high frame rates is our standard.</p>
            </div>
          </div>
        </GlassCard>
      </Section>
      
      {/* Call to Action */}
      <Section id="cta" className={styles.ctaSection}>
        <div className={styles.ctaContent}>
          <h2 className={styles.sectionTitle}>
            {isLoggedIn ? 'Welcome back to the AntVerse.' : 'Ready to Evolve?'}
          </h2>
          <p className={styles.sectionSubtitle}>
            {isLoggedIn 
              ? 'Access your products and manage your licenses.' 
              : 'Join the AntVerse ecosystem and access premium software.'}
          </p>
          <Link href={isLoggedIn ? "/dashboard" : "/account"}>
            <MagneticButton variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
              {isLoggedIn ? 'Go to Dashboard' : 'Create an Account'}
            </MagneticButton>
          </Link>
        </div>
      </Section>
    </div>
  );
}
