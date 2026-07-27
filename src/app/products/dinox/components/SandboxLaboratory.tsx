'use client';
import React from 'react';
import GlassCard from '@/components/GlassCard';

export default function SandboxLaboratory({ sandbox }: { sandbox: any }) {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
      <GlassCard style={{ maxWidth: '800px', width: '90%', padding: '5rem', textAlign: 'center', background: 'rgba(0,0,0,0.6)', border: '1px solid #4facfe' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: '#4facfe' }}>{sandbox.title}</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>{sandbox.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', justifyContent: 'center' }}>
          {sandbox.features.map((f: string, i: number) => (
            <span key={i} style={{ padding: '0.8rem 1.5rem', background: 'rgba(79, 172, 254, 0.1)', borderRadius: '30px', color: '#4facfe' }}>{f}</span>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}