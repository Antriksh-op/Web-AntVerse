'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';

export default function ProgressSystem({ progress }: { progress: any }) {
  if (!progress) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <GlassCard style={{ padding: '4rem', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{progress.title}</h2>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>{progress.description}</p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '2rem' }}>
          {progress.metrics.map((m: any, i: number) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', background: 'linear-gradient(to bottom right, #fff, var(--text-secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{m.value}</div>
              <div style={{ fontSize: '0.9rem', color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '1px' }}>{m.label}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}