'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function MiniGameShowcase({ games }: { games: any[] }) {
  if (!games || games.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Educational Mini Games</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
        {games.map((g, i) => {
          const Icon = (Icons as any)[g.icon] || Icons.Gamepad;
          return (
            <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '0.5rem' }}>
                <Icon size={24} color="var(--accent-color)" />
                <h3 style={{ fontSize: '1.2rem' }}>{g.title}</h3>
              </div>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{g.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}