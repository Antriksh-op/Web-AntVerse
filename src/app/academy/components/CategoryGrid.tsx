'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function CategoryGrid({ categories }: { categories: any[] }) {
  if (!categories || categories.length === 0) return null;
  return (
    <Section id="categories" style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Learning Categories</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {categories.map((c, i) => {
          const Icon = (Icons as any)[c.icon] || Icons.Code;
          return (
            <GlassCard key={i} style={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(255,255,255,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Icon size={24} color="var(--accent-color)" />
              </div>
              <h3 style={{ fontSize: '1.3rem' }}>{c.title}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>{c.description}</p>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}