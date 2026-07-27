'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Target, Gift } from 'lucide-react';

export default function MissionPreview({ missions }: { missions: any[] }) {
  if (!missions || missions.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Mission-Based Progression</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
        {missions.map((m, i) => (
          <GlassCard key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <Target size={24} color="var(--accent-color)" />
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{m.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>{m.description}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#ffbe0b', fontSize: '0.9rem', fontWeight: 'bold', background: 'rgba(255,190,11,0.1)', padding: '0.4rem 0.8rem', borderRadius: '8px' }}>
              <Gift size={16} /> {m.reward}
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}