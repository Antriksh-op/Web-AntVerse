'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';

export default function AcademyCTA({ cta }: { cta: any }) {
  if (!cta) return null;
  return (
    <Section style={{ padding: '6rem 0' }}>
      <GlassCard style={{ padding: '5rem 2rem', textAlign: 'center', background: 'linear-gradient(135deg, rgba(255,255,255,0.05), rgba(0, 240, 255, 0.05))' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>{cta.title}</h2>
        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <Link href={cta.primaryLink}>
            <MagneticButton variant="primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>{cta.primaryText}</MagneticButton>
          </Link>
          <Link href={cta.secondaryLink}>
            <MagneticButton variant="glass" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem' }}>{cta.secondaryText}</MagneticButton>
          </Link>
        </div>
      </GlassCard>
    </Section>
  );
}