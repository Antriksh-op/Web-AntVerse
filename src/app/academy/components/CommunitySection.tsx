'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Users, MessageSquare, Calendar, Disc } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';

export default function CommunitySection({ community }: { community: any }) {
  if (!community) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <GlassCard style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', padding: '4rem 2rem' }}>
        <Users size={48} color="var(--accent-color)" style={{ marginBottom: '1.5rem' }} />
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>{community.title}</h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: '600px', fontSize: '1.1rem', lineHeight: '1.6', marginBottom: '3rem' }}>{community.description}</p>
        
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.5rem', justifyContent: 'center' }}>
          {community.forumsLink && (
            <MagneticButton variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageSquare size={18} /> Forums</MagneticButton>
          )}
          {community.studyGroupsLink && (
            <MagneticButton variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Users size={18} /> Study Groups</MagneticButton>
          )}
          {community.discordLink && (
            <MagneticButton variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Disc size={18} /> Discord Server</MagneticButton>
          )}
          {community.eventsLink && (
            <MagneticButton variant="glass" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={18} /> Events</MagneticButton>
          )}
        </div>
      </GlassCard>
    </Section>
  );
}