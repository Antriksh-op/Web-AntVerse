'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function FeatureCards({ features }: { features: any[] }) {
  if (!features || features.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Platform Features</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {features.map((f, i) => {
          const Icon = (Icons as any)[f.icon] || Icons.Star;
          return (
            <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', alignItems: 'center', textAlign: 'center' }}>
              <div style={{ width: '64px', height: '64px', background: 'rgba(255,255,255,0.05)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--accent-color)' }}>
                <Icon size={32} />
              </div>
              <h3 style={{ fontSize: '1.3rem' }}>{f.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{f.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}