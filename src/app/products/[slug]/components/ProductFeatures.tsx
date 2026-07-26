import React from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';
import { ProductFeature } from '@/types/product-config';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';

export default function ProductFeatures({ features }: { features: ProductFeature[] }) {
  if (!features || features.length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>Features</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {features.map((feature, i) => {
            // Dynamically grab the Lucide icon by name
            const IconComponent = (Icons as any)[feature.icon] || Icons.Code;

            return (
              <GlassCard key={i} className="feature-card">
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: '1rem' }}>
                  <div style={{ 
                    width: '48px', 
                    height: '48px', 
                    borderRadius: '12px', 
                    background: 'rgba(255,255,255,0.05)', 
                    display: 'flex', 
                    alignItems: 'center', 
                    justifyContent: 'center',
                    color: 'var(--accent-blue)'
                  }}>
                    <IconComponent size={24} />
                  </div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 600 }}>{feature.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, flexGrow: 1 }}>
                    {feature.description}
                  </p>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
