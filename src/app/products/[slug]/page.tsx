import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './product.module.css';
import { Download, Info, Zap, Shield, ArrowLeft, Component, Code, Cpu } from 'lucide-react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/utils/supabase/server';

// Helper to map icon names from database to lucide-react icons
const IconMap: Record<string, React.ElementType> = {
  Zap,
  Code,
  Component,
  Shield,
  Cpu
};

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  // In Next.js 15+, dynamic route params are a Promise that must be awaited
  const { slug } = await params;
  
  const supabase = await createClient();
  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('slug', slug)
    .single();
  
  if (!product) {
    notFound();
  }

  const Icon = IconMap[product.icon_name] || Component;

  return (
    <div className={styles.container}>
      <Section className={styles.hero}>
        <div className={styles.backLink}>
          <Link href="/" className={styles.textLink}>
            <ArrowLeft size={16} /> Back to AntVerse
          </Link>
        </div>
        
        <div className={styles.productHeader}>
          <div className={styles.iconContainer}>
            <Icon size={48} className={styles.productIcon} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.25rem' }}>
              <h1 className={styles.title}>{product.title}</h1>
              {product.tier && (
                <span className={`${styles.tierBadge} ${styles[`tier${product.tier}`] || ''}`}>
                  {product.tier}
                </span>
              )}
            </div>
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
          {product.features?.map((feature: string, i: number) => (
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
