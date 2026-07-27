'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProductGalleryImage } from '@/types/product-config';
import Section from '@/components/Section';
import ComparisonSlider from './ComparisonSlider';

export default function ProductGallery({ images }: { images: ProductGalleryImage[] }) {
  if (!images || images.length === 0) return null;

  return (
    <Section style={{ padding: '4rem 0' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>In Action</h2>

        <div style={{
          display: 'flex',
          gap: '2rem',
          alignItems: 'flex-start',
          flexWrap: 'wrap',
        }}>
          {images.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: i * 0.15, duration: 0.6 }}
              style={{
                flex: img.width ? `0 0 ${img.width}` : '1 1 600px',
                maxWidth: '100%',
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem',
              }}
            >
              {img.compareImage ? (
                <ComparisonSlider before={img.image} after={img.compareImage} aspectRatio={img.aspectRatio || '16/9'} />
              ) : (
                <div style={{
                  position: 'relative',
                  width: '100%',
                  aspectRatio: img.aspectRatio || '16/9',
                  borderRadius: '16px',
                  overflow: 'hidden',
                  border: '1px solid var(--glass-border)',
                  boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                  background: 'rgba(255,255,255,0.02)',
                }}>
                  <Image src={img.image} alt={img.title} fill style={{ objectFit: 'cover' }} />
                </div>
              )}
              <div>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{img.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>{img.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </Section>
  );
}
