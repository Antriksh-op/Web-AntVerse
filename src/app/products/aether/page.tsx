import React from 'react';
import { Metadata } from 'next';
import styles from './aether.module.css';
import LiquidChromeBackground from './components/LiquidChromeBackground';
import AetherHero from './components/AetherHero';
import AetherFeatures from './components/AetherFeatures';
import AetherCTA from './components/AetherCTA';
import ProductGallery from '../[slug]/components/ProductGallery';
import ProductHighlights from '../[slug]/components/ProductHighlights';
import { aetherConfig } from '@/config/products/aether';

export const metadata: Metadata = {
  title: 'Aether | AntVerse — The Browser the Web Deserves',
  description: 'Aether is a next-generation AI-powered privacy browser built on speed, clarity, and Chromium. Under active development by AntVerse.',
};

export default function AetherPage() {
  return (
    <div className={styles.pageContainer}>
      <LiquidChromeBackground />
      <AetherHero />
      <AetherFeatures />
      
      <div className={styles.legacySectionsWrapper}>
        <ProductGallery images={aetherConfig.gallery || []} />
        <ProductHighlights highlights={aetherConfig.highlights || []} />
      </div>

      <AetherCTA />
    </div>
  );
}
