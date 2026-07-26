import React from 'react';
import { ProductCTA as ProductCTAType } from '@/types/product-config';
import Section from '@/components/Section';
import SubscribeButton from '@/app/subscriptions/SubscribeButton';

export default function ProductCTA({ 
  cta, 
  tier, 
  priceNum 
}: { 
  cta?: ProductCTAType;
  tier: string;
  priceNum: number;
}) {
  if (!cta) return null;

  return (
    <Section style={{ padding: '8rem 0', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1.5rem', letterSpacing: '-0.02em' }}>
          {cta.title}
        </h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: '3rem' }}>
          {cta.description}
        </p>
        
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <SubscribeButton tier={tier} priceNum={priceNum} />
          
          {cta.docsUrl && (
            <a href={cta.docsUrl} style={{
              display: 'inline-block',
              padding: '0.8rem 2rem',
              borderRadius: '2rem',
              fontWeight: 600,
              background: 'rgba(255,255,255,0.05)',
              color: 'var(--text-primary)',
              textDecoration: 'none',
              border: '1px solid var(--glass-border)',
              transition: 'all 0.3s ease'
            }}>
              Read Documentation
            </a>
          )}
        </div>
      </div>
    </Section>
  );
}
