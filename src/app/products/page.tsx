import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';
import styles from './page.module.css';
import { ArrowRight, Code, Zap, Component, Shield, Cpu } from 'lucide-react';
import { createClient } from '@/utils/supabase/server';

// Helper to map icon names from database to lucide-react icons
const IconMap: Record<string, React.ElementType> = {
  Zap,
  Code,
  Component,
  Shield,
  Cpu
};

export const metadata = {
  title: 'Ecosystem | AntVerse',
  description: 'Discover the premium software tools built in the AntVerse ecosystem.',
};

export default async function ProductsPage() {
  const supabase = await createClient();
  const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: true });

  return (
    <div className={styles.productsContainer}>
      <Section className={styles.header}>
        <h1 className={styles.title}>The Ecosystem</h1>
        <p className={styles.subtitle}>Discover the latest tools crafted for performance and elegance.</p>
      </Section>
      
      <Section>
        <div className={styles.productGrid}>
          {products?.map((product) => {
            const Icon = IconMap[product.icon_name] || Component;
            
            return (
              <GlassCard key={product.id} className={styles.productCard}>
                <div className={styles.productIconWrapper}>
                  <Icon className={styles.productIcon} size={28} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                  <h3 className={styles.productTitle} style={{ marginBottom: 0 }}>{product.title}</h3>
                  {product.tier && (
                    <span className={`${styles.tierBadge} ${styles[`tier${product.tier}`] || ''}`}>
                      {product.tier}
                    </span>
                  )}
                </div>
                <p className={styles.productDescription}>
                  {product.description}
                </p>
                <div className={styles.productActions}>
                  <MagneticButton variant="primary" style={{ padding: '0.6rem 1.25rem', fontSize: '0.95rem' }}>
                    Download
                  </MagneticButton>
                  <Link href={`/products/${product.slug}`} className={styles.textLink}>
                    Learn More <ArrowRight size={16} />
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
