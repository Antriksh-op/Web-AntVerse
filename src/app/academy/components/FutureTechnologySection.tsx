'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function FutureTechnologySection({ tech }: { tech: any[] }) {
  if (!tech || tech.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Future Technologies</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
        {tech.map((t, i) => {
          const Icon = (Icons as any)[t.icon] || Icons.Zap;
          return (
            <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ color: 'var(--accent-color)' }}><Icon size={32} /></div>
              <h3 style={{ fontSize: '1.3rem' }}>{t.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{t.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}