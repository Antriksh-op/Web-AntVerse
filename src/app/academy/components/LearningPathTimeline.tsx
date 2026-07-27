'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Route } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';

export default function LearningPathTimeline({ paths }: { paths: any[] }) {
  if (!paths || paths.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Learning Paths</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        {paths.map((p, i) => (
          <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '2rem', flexWrap: 'wrap' }}>
              <div style={{ flex: 1, minWidth: '300px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem' }}>
                  <div style={{ background: 'var(--accent-color)', color: '#000', padding: '0.5rem', borderRadius: '12px' }}><Route size={20} /></div>
                  <h3 style={{ fontSize: '1.6rem' }}>{p.title}</h3>
                </div>
                <p style={{ color: 'var(--text-secondary)', lineHeight: '1.6', marginBottom: '1rem' }}>{p.description}</p>
                <div style={{ display: 'flex', gap: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem', flexWrap: 'wrap' }}>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', borderRadius: '8px' }}>{p.estimatedTime}</span>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', borderRadius: '8px' }}>{p.difficulty}</span>
                  <span style={{ background: 'rgba(255,255,255,0.05)', padding: '0.4rem 0.8rem', borderRadius: '8px' }}>{p.modules} Modules</span>
                </div>
              </div>
              <Link href={p.link} style={{ textDecoration: 'none' }}>
                <MagneticButton variant="glass" style={{ padding: '1rem 2rem' }}>{p.ctaText}</MagneticButton>
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}