'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import { Target, Clock, Activity } from 'lucide-react';

export default function UniverseGrid({ universes }: { universes: any[] }) {
  if (!universes || universes.length === 0) return null;
  return (
    <Section id="universes" style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Programming Universes</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {universes.map((u, i) => (
          <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div style={{ width: '60px', height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '16px' }} />
              <div style={{ fontSize: '0.75rem', background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.8rem', borderRadius: '20px' }}>{u.status}</div>
            </div>
            <h3 style={{ fontSize: '1.5rem' }}>{u.name}</h3>
            <p style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>{u.description}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Activity size={16} /> {u.difficulty}</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Target size={16} /> {u.missionCount} Missions</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> ~{u.estimatedHours} Hours</div>
            </div>
            <MagneticButton variant="glass" style={{ width: '100%' }}>{u.ctaText}</MagneticButton>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}