'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import Image from 'next/image';
import Link from 'next/link';

export default function PlatformGrid({ platforms }: { platforms: any[] }) {
  if (!platforms || platforms.length === 0) return null;
  return (
    <Section id="platforms" style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Learning Platforms</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {platforms.map((p, i) => (
          <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', alignItems: 'center', textAlign: 'center' }}>
            {p.logo && (
              <div style={{ position: 'relative', width: '120px', height: '120px', borderRadius: '20px', overflow: 'hidden', background: 'rgba(255,255,255,0.02)', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Image src={p.logo} alt={`${p.name} logo`} fill style={{ objectFit: 'contain' }} />
              </div>
            )}
            <div>
              <div style={{ fontSize: '0.8rem', color: 'var(--accent-color)', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '0.5rem' }}>{p.category} • {p.status}</div>
              <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{p.name}</h3>
              <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6' }}>{p.description}</p>
            </div>
            <Link href={p.link} style={{ marginTop: 'auto', width: '100%', textDecoration: 'none' }}>
              <MagneticButton variant="primary" style={{ width: '100%' }}>{p.ctaText}</MagneticButton>
            </Link>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}