import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import styles from './page.module.css';
import HeroSection from '@/components/HeroSection';
import CtaSection from '@/components/CtaSection';
import InteractiveBackground from '@/components/InteractiveBackground';

export default function Home() {
  return (
    <div className={styles.homeContainer}>
      {/* Dynamic Background */}
      <InteractiveBackground />

      {/* Hero Section */}
      <HeroSection />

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
      <CtaSection />
    </div>
  );
}
