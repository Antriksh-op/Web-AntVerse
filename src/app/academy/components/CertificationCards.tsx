'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { ShieldCheck, Check } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';

export default function CertificationCards({ certifications }: { certifications: any[] }) {
  if (!certifications || certifications.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Official Certifications</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
        {certifications.map((c, i) => (
          <GlassCard key={i} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
              <div style={{ width: '80px', height: '80px', background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <ShieldCheck size={40} color="var(--accent-color)" />
              </div>
              <div>
                <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '0.3rem' }}>{c.platform} • {c.difficulty}</div>
                <h3 style={{ fontSize: '1.3rem', lineHeight: '1.3' }}>{c.title}</h3>
              </div>
            </div>
            <p style={{ color: 'var(--text-secondary)', flexGrow: 1 }}>{c.description}</p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
              <div style={{ fontWeight: 'bold', fontSize: '0.9rem', marginBottom: '0.5rem' }}>Requirements:</div>
              {c.requirements.map((r: string, idx: number) => (
                <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                  <Check size={16} color="var(--accent-color)" style={{ marginTop: '0.2rem', flexShrink: 0 }} />
                  <span>{r}</span>
                </div>
              ))}
            </div>
            <Link href={c.link} style={{ textDecoration: 'none' }}>
              <MagneticButton variant="glass" style={{ width: '100%' }}>{c.ctaText}</MagneticButton>
            </Link>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}