'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import GlassCard from '@/components/GlassCard';
import { Gamepad2, Puzzle, Search, Keyboard } from 'lucide-react';

export default function ArcadeCave({ games }: { games: any[] }) {
  const caveRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!caveRef.current) return;
    gsap.fromTo(caveRef.current.children, { y: 100, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.2, scrollTrigger: { trigger: caveRef.current, start: 'top 80%' } });
  }, []);

  return (
    <section style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 5vw', position: 'relative', zIndex: 2 }}>
      <h2 style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center' }}>The Arcade Cave</h2>
      <div ref={caveRef} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
        {games.map((g, i) => (
          <GlassCard key={i} style={{ padding: '3rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', background: 'rgba(255,255,255,0.02)' }}>
            <div style={{ padding: '1.5rem', borderRadius: '50%', background: 'rgba(255,255,255,0.05)', marginBottom: '1.5rem', color: '#ff006e' }}>
              {i === 0 ? <Keyboard size={40} /> : i === 1 ? <Puzzle size={40} /> : <Search size={40} />}
            </div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{g.title}</h3>
            <p style={{ color: 'var(--text-secondary)' }}>{g.description}</p>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}