'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Target, Award } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';

export default function ChallengeCards({ challenges }: { challenges: any[] }) {
  if (!challenges || challenges.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Interactive Challenges</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {challenges.map((c, i) => (
          <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--accent-color)' }}><Target size={20} /> {c.difficulty}</div>
              <div style={{ fontSize: '0.8rem', background: 'rgba(255,255,255,0.1)', padding: '0.3rem 0.6rem', borderRadius: '12px' }}>{c.status}</div>
            </div>
            <h3 style={{ fontSize: '1.4rem' }}>{c.title}</h3>
            <p style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>{c.description}</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
              <Award size={16} /> Reward: {c.reward}
            </div>
            <Link href={c.link} style={{ textDecoration: 'none', width: '100%' }}>
              <MagneticButton variant="primary" style={{ width: '100%' }}>{c.ctaText}</MagneticButton>
            </Link>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}