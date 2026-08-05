'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ProductHighlight } from '@/types/product-config';
import Section from '@/components/Section';
import { ArrowRight } from 'lucide-react';
import ComparisonSlider from './ComparisonSlider';

export default function ProductHighlights({ highlights }: { highlights: ProductHighlight[] }) {
  if (!highlights || highlights.length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8rem', padding: '0 2rem' }}>
        {highlights.map((highlight, i) => {
          const isEven = i % 2 === 0;

          return (
            <div 
              key={i} 
              style={{ 
                display: 'flex', 
                flexDirection: isEven ? 'row' : 'row-reverse',
                alignItems: 'center',
                gap: '4rem',
                flexWrap: 'wrap'
              }}
            >
              <motion.div 
                style={{ flex: '1 1 400px' }}
                initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
              >
                <h2 style={{ fontSize: '2.5rem', fontWeight: 700, marginBottom: '1.5rem', lineHeight: 1.2 }}>
                  {highlight.title}
                </h2>
                <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
                  {highlight.description}
                </p>
                {highlight.ctaText && highlight.ctaLink && (
                  <Link href={highlight.ctaLink} style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    gap: '0.5rem', 
                    color: 'var(--accent-blue)', 
                    fontWeight: 500,
                    textDecoration: 'none'
                  }}>
                    <span>{highlight.ctaText}</span>
                    <ArrowRight size={18} />
                  </Link>
                )}
              </motion.div>

              <motion.div 
                style={{ flex: '1 1 400px', display: 'flex', flexDirection: 'column' }}
                initial={{ opacity: 0, x: isEven ? 50 : -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.6 }}
              >
                {highlight.compareImage ? (
                  <ComparisonSlider 
                    before={highlight.image} 
                    after={highlight.compareImage} 
                    aspectRatio={highlight.aspectRatio || '16/9'} 
                  />
                ) : (
                  <div style={{ 
                    position: 'relative', 
                    width: '100%', 
                    aspectRatio: highlight.aspectRatio || '16/9',
                    borderRadius: '24px',
                    overflow: 'hidden',
                    border: '1px solid var(--glass-border)',
                    boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
                    background: 'rgba(255,255,255,0.02)'
                  }}>
                    <Image 
                      src={highlight.image} 
                      alt={highlight.title} 
                      fill 
                      style={{ objectFit: 'cover' }} 
                    />
                  </div>
                )}
              </motion.div>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
