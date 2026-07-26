import React from 'react';
import { motion } from 'framer-motion';
import { ProductSpecifications as ProductSpecificationsType } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductSpecifications({ specs }: { specs?: ProductSpecificationsType }) {
  if (!specs || Object.keys(specs).length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>Specifications</h2>
        
        <div style={{ 
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--glass-border)',
          borderRadius: '16px',
          overflow: 'hidden'
        }}>
          {Object.entries(specs).map(([key, value], i) => (
            <div 
              key={key} 
              style={{ 
                display: 'flex', 
                padding: '1.5rem 2rem',
                borderBottom: i < Object.keys(specs).length - 1 ? '1px solid var(--glass-border)' : 'none',
                background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.01)',
                flexWrap: 'wrap',
                gap: '1rem'
              }}
            >
              <div style={{ flex: '1 1 200px', fontWeight: 600, color: 'var(--text-secondary)' }}>
                {key}
              </div>
              <div style={{ flex: '2 1 300px', color: 'var(--text-primary)' }}>
                {value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}
