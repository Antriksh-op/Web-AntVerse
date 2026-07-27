'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Terminal, Check } from 'lucide-react';

export default function SandboxPreview({ sandbox }: { sandbox: any }) {
  if (!sandbox) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <GlassCard style={{ padding: '4rem 2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <Terminal size={48} color="var(--text-primary)" style={{ marginBottom: '1.5rem' }} />
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{sandbox.title}</h2>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem', marginBottom: '2rem' }}>{sandbox.description}</p>
          <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {sandbox.features.map((f: string, i: number) => (
              <span key={i} style={{ background: 'rgba(255,255,255,0.05)', padding: '0.5rem 1rem', borderRadius: '20px', fontSize: '0.9rem' }}>{f}</span>
            ))}
          </div>
        </div>
      </GlassCard>
    </Section>
  );
}