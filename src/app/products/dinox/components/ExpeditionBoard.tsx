'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import GlassCard from '@/components/GlassCard';

export default function ExpeditionBoard({ missions }: { missions: any[] }) {
  const boardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!boardRef.current) return;
    gsap.fromTo(boardRef.current, { rotationX: 45, opacity: 0 }, { rotationX: 0, opacity: 1, scrollTrigger: { trigger: boardRef.current, start: 'top 80%' } });
  }, []);

  return (
    <section style={{ minHeight: '150vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2, perspective: '1000px' }}>
      <h2 style={{ fontSize: '4rem', marginBottom: '4rem', textAlign: 'center', textTransform: 'uppercase', letterSpacing: '4px' }}>Expedition Board</h2>
      <div ref={boardRef} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', width: '90%', maxWidth: '800px' }}>
        {missions.map((m, i) => (
          <GlassCard key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '2rem 3rem', background: 'rgba(255,255,255,0.03)' }}>
            <div>
              <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{m.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{m.description}</p>
            </div>
            <div style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#ffbe0b' }}>
              {m.reward}
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}