'use client';
import React from 'react';
import GlassCard from '@/components/GlassCard';

export default function CommunityVillage({ community }: { community: any }) {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
      <GlassCard style={{ maxWidth: '1000px', width: '90%', padding: '5rem', textAlign: 'center', background: 'rgba(0,0,0,0.4)' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: '#00f5d4' }}>{community.title}</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>{community.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
          {community.features.map((f: string, i: number) => (
            <div key={i} style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', minWidth: '200px' }}>
              <h4 style={{ fontSize: '1.2rem' }}>{f}</h4>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}