import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './product.module.css';
import { Download, Info, Zap, Shield, ArrowLeft } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';

// Mock database
const products = {
  aether: {
    name: 'Aether',
    tagline: 'The Web, Refined.',
    description: 'A next-generation browser built on the principles of speed, privacy, and minimalist design. Strip away the noise and focus on what matters.',
    version: '1.2.0',
    icon: <Zap size={48} className={styles.iconBlue} />,
    features: ['Ultra-fast rendering', 'Built-in ad blocker', 'Tab hibernation'],
  },
  veil: {
    name: 'Veil',
    tagline: 'Privacy First.',
    description: 'Advanced privacy tools and utilities for developers. Control your data footprint effortlessly.',
    version: '0.9.0 Beta',
    icon: <Shield size={48} className={styles.iconPurple} />,
    features: ['Network routing', 'Data anonymization', 'Local encryption'],
  }
};

export default function ProductPage({ params }: { params: { slug: string } }) {
  const product = products[params.slug as keyof typeof products];
  
  if (!product) {
    notFound();
  }

  return (
    <div className={styles.container}>
      <Section className={styles.hero}>
        <div className={styles.backLink}>
          <Link href="/" className="textLink">
            <ArrowLeft size={16} /> Back to AntVerse
          </Link>
        </div>
        
        <div className={styles.productHeader}>
          <div className={styles.iconContainer}>
            {product.icon}
          </div>
          <div>
            <h1 className={styles.title}>{product.name}</h1>
            <p className={styles.tagline}>{product.tagline}</p>
          </div>
        </div>
        
        <p className={styles.description}>{product.description}</p>
        
        <div className={styles.actions}>
          <MagneticButton variant="primary" style={{ padding: '1rem 2rem' }}>
            <Download size={20} style={{ marginRight: '0.5rem' }} />
            Download for Windows
          </MagneticButton>
          <span className={styles.versionInfo}>Version {product.version}</span>
        </div>
      </Section>

      <Section className={styles.features}>
        <h2 className={styles.sectionTitle}>Features</h2>
        <div className={styles.featureGrid}>
          {product.features.map((feature, i) => (
            <GlassCard key={i} hoverEffect={true} className={styles.featureCard}>
              <Info size={24} className={styles.featureIcon} />
              <h3 className={styles.featureTitle}>{feature}</h3>
            </GlassCard>
          ))}
        </div>
      </Section>
    </div>
  );
}
