'use client';
import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Clock, BarChart, User } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';

export default function CourseGrid({ courses }: { courses: any[] }) {
  if (!courses || courses.length === 0) return null;
  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Featured Courses</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '2rem' }}>
        {courses.map((c, i) => (
          <GlassCard key={i} style={{ padding: '0', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ width: '100%', height: '180px', background: 'rgba(255,255,255,0.05)', position: 'relative' }}>
              <div style={{ position: 'absolute', top: '1rem', right: '1rem', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', padding: '0.4rem 0.8rem', borderRadius: '20px', fontSize: '0.75rem', fontWeight: 'bold' }}>{c.status}</div>
            </div>
            <div style={{ padding: '2rem', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
              <div style={{ color: 'var(--accent-color)', fontSize: '0.8rem', textTransform: 'uppercase', marginBottom: '0.5rem' }}>{c.category}</div>
              <h3 style={{ fontSize: '1.4rem', marginBottom: '1.5rem', lineHeight: '1.4' }}>{c.title}</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem', marginBottom: '2rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} /> {c.instructor}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BarChart size={16} /> {c.difficulty}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} /> {c.duration}</div>
              </div>
              <Link href={c.link} style={{ marginTop: 'auto', width: '100%', textDecoration: 'none' }}>
                <MagneticButton variant="glass" style={{ width: '100%' }}>{c.ctaText}</MagneticButton>
              </Link>
            </div>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}