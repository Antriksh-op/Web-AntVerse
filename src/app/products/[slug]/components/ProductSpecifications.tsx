import React from 'react';
import { motion } from 'framer-motion';
import { ProductSpecifications as ProductSpecificationsType } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductSpecifications({ specs }: { specs?: ProductSpecificationsType }) {
  if (!specs || Object.keys(specs).length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', width: '100%' }}>
      <div style={{ padding: '0 2rem', maxWidth: '1200px', margin: '0 auto' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>Specifications</h2>
        
        <div style={{ 
          background: 'var(--glass-border)',
          border: '1px solid var(--glass-border)',
          borderRadius: '16px',
          overflow: 'hidden',
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '1px'
        }}>
          {Object.entries(specs).map(([key, value], i) => (
            <div 
              key={key} 
              style={{ 
                display: 'flex', 
                flexDirection: 'column',
                padding: '1.5rem',
                background: 'var(--bg-primary)',
                gap: '0.5rem',
                height: '100%'
              }}
            >
              <div style={{ fontWeight: 600, color: 'var(--text-secondary)', fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
                {key}
              </div>
              <div style={{ color: 'var(--text-primary)', fontSize: '1.05rem', fontWeight: 500, wordBreak: 'break-word' }}>
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
