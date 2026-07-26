import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ProductRelated as ProductRelatedType } from '@/types/product-config';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { ArrowRight } from 'lucide-react';

export default function ProductRelated({ related }: { related?: ProductRelatedType[] }) {
  if (!related || related.length === 0) return null;

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>Explore the Ecosystem</h2>
        
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
          gap: '2rem' 
        }}>
          {related.map((prod, i) => (
            <Link key={i} href={prod.link} style={{ textDecoration: 'none' }}>
              <GlassCard className="related-card" hoverEffect={true}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '1.5rem', padding: '1rem' }}>
                  <div style={{ 
                    position: 'relative', 
                    width: '80px', 
                    height: '80px', 
                    borderRadius: '20px', 
                    overflow: 'hidden',
                    background: 'rgba(255,255,255,0.05)',
                    padding: '1rem'
                  }}>
                    <Image 
                      src={prod.image} 
                      alt={prod.name} 
                      fill 
                      style={{ objectFit: 'contain', padding: '10px' }} 
                    />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'var(--text-primary)', marginBottom: '0.5rem' }}>
                      {prod.name}
                    </h3>
                    <p style={{ color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '1.5rem' }}>
                      {prod.description}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', color: 'var(--accent-blue)', fontWeight: 500 }}>
                      Learn More <ArrowRight size={16} />
                    </div>
                  </div>
                </div>
              </GlassCard>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}
