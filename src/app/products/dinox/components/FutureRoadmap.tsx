'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function FutureRoadmap({ roadmap }: { roadmap: any[] }) {
  if (!roadmap || roadmap.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Future Roadmap</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {roadmap.map((r, i) => {
          const Icon = (Icons as any)[r.icon] || Icons.Rocket;
          return (
            <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', opacity: 0.7 }}>
              <div style={{ color: 'var(--text-secondary)' }}><Icon size={24} /></div>
              <h3 style={{ fontSize: '1.1rem' }}>{r.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{r.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}