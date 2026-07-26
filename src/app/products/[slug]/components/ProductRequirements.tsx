import React from 'react';
import { ProductRequirements as ProductRequirementsType } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductRequirements({ requirements }: { requirements?: ProductRequirementsType }) {
  if (!requirements) return null;

  const renderRequirementList = (req: any, title: string) => (
    <div style={{ flex: '1 1 300px' }}>
      <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--accent-blue)', fontWeight: 600 }}>{title}</h3>
      <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {Object.entries(req).map(([key, value]) => (
          <li key={key} style={{ display: 'flex', flexDirection: 'column', gap: '0.2rem' }}>
            <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
              {key}
            </span>
            <span style={{ color: 'var(--text-primary)' }}>{value as React.ReactNode}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  return (
    <Section style={{ padding: '6rem 0', maxWidth: '1000px', margin: '0 auto' }}>
      <div style={{ padding: '0 2rem' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>System Requirements</h2>
        
        <div style={{ 
          display: 'flex', 
          gap: '4rem', 
          flexWrap: 'wrap',
          background: 'rgba(255,255,255,0.02)',
          border: '1px solid var(--glass-border)',
          borderRadius: '24px',
          padding: '3rem'
        }}>
          {renderRequirementList(requirements.minimum, 'Minimum Requirements')}
          {renderRequirementList(requirements.recommended, 'Recommended Requirements')}
        </div>
      </div>
    </Section>
  );
}
