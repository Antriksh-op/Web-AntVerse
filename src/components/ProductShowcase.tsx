'use client';

import React from 'react';
import { motion } from 'framer-motion';
import styles from './ProductShowcase.module.css';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Zap, Code, Component, Shield, Cpu } from 'lucide-react';

const IconMap: Record<string, any> = {
  Zap,
  Code,
  Component,
  Shield,
  Cpu
};

export default function ProductShowcase({ products }: { products: any[] }) {
  if (!products || products.length === 0) return null;

  return (
    <div className={styles.showcaseContainer}>
      {products.map((product, index) => {
        const Icon = IconMap[product.icon_name] || Component;
        const tierClass = product.tier === 'Apex' ? styles.tierApexText 
                       : product.tier === 'Pro' ? styles.tierProText 
                       : product.tier === 'Free' ? styles.tierFreeText
                       : styles.tierStandardText;
        
        const auraClass = product.tier === 'Apex' ? styles.auraApex 
                        : product.tier === 'Pro' ? styles.auraPro 
                        : product.tier === 'Free' ? styles.auraFree
                        : styles.auraStandard;

        return (
          <motion.div 
            key={product.id} 
            className={styles.productSection}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Glowing Aura Background */}
            <div className={`${styles.aura} ${auraClass}`} />

            <div className={styles.contentContainer}>
              {product.tier && (
                <div className={`${styles.tierOverline} ${tierClass}`}>
                  — {product.tier} Tier —
                </div>
              )}
              
              <h2 className={styles.title}>{product.title}</h2>
              <h3 className={styles.tagline}>{product.tagline}</h3>
              <p className={styles.description}>{product.description}</p>
              
              <div className={styles.actions}>
                <Link href={`/products/${product.slug}`}>
                  <MagneticButton variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Discover {product.title}
                  </MagneticButton>
                </Link>
                {product.slug !== 'aether' && product.slug !== 'veil' && product.slug !== 'flux' && product.slug !== 'zyrax' && product.slug !== 'qrio' && (
                  <MagneticButton variant="glass" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
                    Download
                  </MagneticButton>
                )}
              </div>
            </div>

            <div className={styles.mockupContainer}>
              {/* Abstract Glass Mockup */}
              <motion.div 
                className={styles.glassPane}
                initial={{ scale: 0.9, opacity: 0, rotateX: 10 }}
                whileInView={{ scale: 1, opacity: 1, rotateX: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className={styles.glassHeader}>
                  <div className={styles.glassDot} style={{ background: '#ff5f56' }} />
                  <div className={styles.glassDot} style={{ background: '#ffbd2e' }} />
                  <div className={styles.glassDot} style={{ background: '#27c93f' }} />
                </div>
                <div className={styles.glassBody}>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    style={{ position: 'relative', width: '60%', height: '60%', minWidth: '150px', minHeight: '150px', maxWidth: '350px', maxHeight: '350px' }}
                  >
                    {product.slug === 'aether' || product.slug === 'veil' || product.slug === 'flux' || product.slug === 'zyrax' || product.slug === 'qrio' ? (
                      <Image 
                        src={`/images/logos/${product.slug}.png`}
                        alt={`${product.title} Logo`}
                        fill
                        draggable={false}
                        style={{ objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.2))', pointerEvents: 'none' }}
                      />
                    ) : (
                      <Icon size={120} className={styles.mockupIcon} strokeWidth={1} />
                    )}
                  </motion.div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
