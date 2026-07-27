'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';

export default function WorldBiomes({ universes }: { universes: any[] }) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current) return;
    
    const sections = gsap.utils.toArray('.biome-section');
    sections.forEach((section: any, i) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 100 },
        { 
          opacity: 1, 
          y: 0, 
          scrollTrigger: {
            trigger: section,
            start: 'top center+=100',
            end: 'bottom center',
            scrub: true
          }
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} style={{ display: 'flex', flexDirection: 'column', gap: '50vh', padding: '20vh 5vw', position: 'relative', zIndex: 2 }}>
      {universes.map((u, i) => (
        <section key={i} className="biome-section" style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end' }}>
          <GlassCard style={{ maxWidth: '600px', padding: '4rem', background: 'rgba(10,10,10,0.6)', backdropFilter: 'blur(20px)' }}>
            <h2 style={{ fontSize: '4rem', marginBottom: '1rem', background: 'linear-gradient(to bottom, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>{u.name}</h2>
            <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: '1.8' }}>{u.description}</p>
            <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem' }}>
              <span style={{ padding: '0.5rem 1rem', background: u.color || 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '0.9rem', color: u.color ? '#fff' : 'inherit' }}>{u.difficulty}</span>
              <span style={{ padding: '0.5rem 1rem', background: u.color || 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '0.9rem', color: u.color ? '#fff' : 'inherit' }}>{u.missionCount}</span>
            </div>
            <MagneticButton variant="primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>{u.ctaText}</MagneticButton>
          </GlassCard>
        </section>
      ))}
    </div>
  );
}