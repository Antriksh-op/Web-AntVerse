'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import GlassCard from '@/components/GlassCard';
import { Heart, Zap, Trophy, TrendingUp } from 'lucide-react';

export default function DinoNest({ progress }: { progress: any }) {
  const nestRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!nestRef.current) return;
    gsap.fromTo(nestRef.current, { scale: 0.8, opacity: 0 }, { scale: 1, opacity: 1, scrollTrigger: { trigger: nestRef.current, start: 'top center', end: 'center center', scrub: true } });
  }, []);

  return (
    <section style={{ minHeight: '150vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
      <div ref={nestRef} style={{ width: '90%', maxWidth: '1000px' }}>
        <GlassCard style={{ padding: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <h2 style={{ fontSize: '3rem', marginBottom: '3rem' }}>My Dino Nest</h2>
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
            {/* Mockup of advanced stats */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Trophy size={32} color="#ffbe0b" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>Lvl 42</span><span style={{ color: 'var(--text-secondary)' }}>Current Evolution</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><TrendingUp size={32} color="#3a86ff" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>15,400</span><span style={{ color: 'var(--text-secondary)' }}>Total XP</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Heart size={32} color="#ff006e" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>Happy</span><span style={{ color: 'var(--text-secondary)' }}>Dino Mood</span></div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Zap size={32} color="#00f5d4" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>98%</span><span style={{ color: 'var(--text-secondary)' }}>Energy Level</span></div>
          </div>
        </GlassCard>
      </div>
    </section>
  );
}