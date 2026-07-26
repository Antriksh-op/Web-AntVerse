import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProductGalleryImage } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductGallery({ images }: { images: ProductGalleryImage[] }) {
  if (!images || images.length === 0) return null;

  return (
    <Section style={{ padding: '4rem 0', maxWidth: '100%', overflow: 'hidden' }}>
      <div style={{ padding: '0 5%' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>In Action</h2>
      </div>
      
      <div style={{ 
        display: 'flex', 
        gap: '2rem', 
        padding: '1rem 5%', 
        overflowX: 'auto', 
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none', // hide scrollbar for cleaner look
      }}>
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            style={{ 
              minWidth: '300px', 
              width: '80%', 
              maxWidth: '800px', 
              flexShrink: 0,
              scrollSnapAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem'
            }}
          >
            <div style={{ 
              position: 'relative', 
              aspectRatio: '16/9', 
              borderRadius: '16px', 
              overflow: 'hidden',
              border: '1px solid var(--glass-border)',
              boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
              background: 'rgba(255,255,255,0.02)'
            }}>
              <Image 
                src={img.image} 
                alt={img.title} 
                fill 
                style={{ objectFit: 'cover' }} 
              />
            </div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{img.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{img.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
