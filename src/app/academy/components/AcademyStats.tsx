'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';

export default function AcademyStats({ stats }: { stats: any[] }) {
  if (!stats || stats.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <GlassCard style={{ padding: '3rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem', textAlign: 'center' }}>
          {stats.map((s, i) => (
            <div key={i} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <div style={{ fontSize: '3rem', fontWeight: 'bold', background: 'linear-gradient(to right, #fff, var(--accent-color))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                {s.value}{s.suffix}
              </div>
              <div style={{ color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px', fontSize: '0.9rem' }}>{s.label}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}