'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Users, Check } from 'lucide-react';

export default function CommunityPreview({ community }: { community: any }) {
  if (!community) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <GlassCard style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '4rem 2rem' }}>
        <Users size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{community.title}</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem', marginBottom: '2rem' }}>{community.description}</p>
        <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {community.features.map((f: string, i: number) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Check size={18} color="var(--accent-color)" /> <span>{f}</span>
            </div>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}