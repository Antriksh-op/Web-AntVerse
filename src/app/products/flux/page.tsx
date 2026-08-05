import React from 'react';
import { Metadata } from 'next';
import styles from './flux.module.css';
import HeroSection from './components/HeroSection';
import FeatureGrid from './components/FeatureGrid';
import FinalCTA from './components/FinalCTA';

export const metadata: Metadata = {
  title: 'Flux | AntVerse - Liquid Glass Currency Conversion',
  description: 'Experience Flux, the ultimate desktop currency conversion and market analysis engine built by AntVerse. Free download for Windows.',
};

export default function FluxPage() {
  return (
    <div className={styles.pageContainer}>
      {/* Abstract Glowing Backgrounds */}
      <div className={styles.ambientBackground}>
        <div className={styles.glowOrb1}></div>
        <div className={styles.glowOrb2}></div>
        <div className={styles.glowOrb3}></div>
      </div>

      <HeroSection />
      <FeatureGrid />
      <FinalCTA />
    </div>
  );
}
