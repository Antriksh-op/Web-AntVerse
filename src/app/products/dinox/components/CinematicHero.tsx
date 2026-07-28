'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';
import { Crown } from 'lucide-react';

export default function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    if (!containerRef.current || !logoRef.current || !textRef.current) return;

    gsap.to(logoRef.current, {
      scale: 1.5,
      y: 100,
      opacity: 0,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    gsap.to(textRef.current, {
      y: -100,
      opacity: 0,
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });
  }, []);

  return (
    <section ref={containerRef} style={{ height: '150vh', position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      {/* Stone Cave Environment Representation */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 1 }} />
      
      <div ref={logoRef} style={{ zIndex: 2, position: 'relative', width: '300px', height: '300px', filter: 'drop-shadow(0 0 30px rgba(79, 172, 254, 0.4))' }}>
        <Image src="/images/logos/dinox.png" alt="DinoX" fill style={{ objectFit: 'contain', pointerEvents: 'none' }} />
      </div>

      <div ref={textRef} style={{ zIndex: 2, marginTop: '2rem', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ 
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem', 
          background: 'rgba(217, 70, 239, 0.1)', border: '1px solid rgba(217, 70, 239, 0.3)', 
          padding: '0.5rem 1rem', borderRadius: '20px', color: '#d946ef', 
          marginBottom: '1rem', boxShadow: '0 0 20px rgba(217, 70, 239, 0.15)'
        }}>
          <Crown size={16} />
          <span style={{ fontSize: '0.8rem', fontWeight: 700, letterSpacing: '1px', textTransform: 'uppercase' }}>Professional Academy Course</span>
        </div>
        <h1 style={{ fontSize: '3rem', letterSpacing: '8px', textTransform: 'uppercase', background: 'linear-gradient(to right, #4facfe, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Awaken Your Universe
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '1rem', letterSpacing: '2px', textTransform: 'uppercase' }}>Descend to begin your evolution</p>
      </div>
    </section>
  );
}