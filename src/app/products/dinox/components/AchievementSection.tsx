'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import * as Icons from 'lucide-react';

export default function AchievementSection({ achievements }: { achievements: any[] }) {
  if (!achievements || achievements.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Achievements & Milestones</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
        {achievements.map((a, i) => {
          const Icon = (Icons as any)[a.icon] || Icons.Award;
          return (
            <GlassCard key={i} style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <div style={{ width: '48px', height: '48px', background: 'linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0))', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#ffbe0b' }}>
                <Icon size={24} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.1rem', marginBottom: '0.2rem' }}>{a.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem' }}>{a.description}</p>
              </div>
            </GlassCard>
          );
        })}
      </div>
    </Section>
  );
}