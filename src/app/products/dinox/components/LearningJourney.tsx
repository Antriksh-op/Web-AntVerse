'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';

export default function LearningJourney({ journey }: { journey: any[] }) {
  if (!journey || journey.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>The Learning Flow</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
        {journey.map((step, i) => (
          <GlassCard key={i} style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '1.5rem 2rem' }}>
            <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--accent-color)', opacity: 0.5 }}>{step.step}</div>
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.3rem' }}>{step.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{step.description}</p>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}