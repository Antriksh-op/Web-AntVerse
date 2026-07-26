import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';
import styles from './page.module.css';
import { ArrowRight, Code, Zap, Component, Shield, Cpu } from 'lucide-react';
import HeroSection from '@/components/HeroSection';
import CtaSection from '@/components/CtaSection';
import { createClient } from '@/utils/supabase/server';

// Helper to map icon names from database to lucide-react icons
const IconMap: Record<string, React.ElementType> = {
  Zap,
  Code,
  Component,
  Shield,
  Cpu
};

export default async function Home() {
  const supabase = await createClient();
  const { data: products } = await supabase.from('products').select('*').order('created_at', { ascending: true });

  return (
    <div className={styles.homeContainer}>
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Products */}
      <Section id="featured" className={styles.featuredSection}>
        <h2 className={styles.sectionTitle}>Featured Innovations</h2>
        <p className={styles.sectionSubtitle}>Discover the latest tools crafted for performance and elegance.</p>
        
        <div className={styles.productGrid}>
          {products?.map((product) => {
            const Icon = IconMap[product.icon_name] || Component;
            
            return (
              <GlassCard key={product.id} className={styles.productCard}>
                <div className={styles.productIconWrapper}>
                  <Icon className={styles.productIcon} />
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
