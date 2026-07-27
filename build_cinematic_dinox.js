const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'app', 'products', 'dinox', 'components');

// Delete old components
const oldComponents = [
  'AchievementSection.tsx',
  'CommunityPreview.tsx',
  'DinoHero.tsx',
  'FeatureCards.tsx',
  'FutureRoadmap.tsx',
  'LearningJourney.tsx',
  'MiniGameShowcase.tsx',
  'MissionPreview.tsx',
  'ProgressSystem.tsx',
  'SandboxPreview.tsx',
  'UniverseGrid.tsx'
];

oldComponents.forEach(file => {
  const p = path.join(dir, file);
  if (fs.existsSync(p)) fs.unlinkSync(p);
});

// New Components
const components = {
  'WorldCanvas.tsx': `'use client';
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AmbientParticles() {
  const ref = useRef<any>();
  const [positions] = React.useState(() => {
    const arr = new Float32Array(5000 * 3);
    for (let i = 0; i < 5000; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 20;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#4facfe" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
}

export default function WorldCanvas() {
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', zIndex: -1, background: 'radial-gradient(circle at center, #0a0a0a 0%, #000000 100%)' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <fog attach="fog" args={['#000', 2, 10]} />
        <ambientLight intensity={0.5} />
        <AmbientParticles />
      </Canvas>
    </div>
  );
}`,
  'CinematicHero.tsx': `'use client';
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import Image from 'next/image';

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
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent, rgba(0,0,0,0.9))', zIndex: 1 }} />
      
      <div ref={logoRef} style={{ zIndex: 2, position: 'relative', width: '300px', height: '300px', filter: 'drop-shadow(0 0 30px rgba(79, 172, 254, 0.4))' }}>
        <Image src="/images/logos/dinox.png" alt="DinoX" fill style={{ objectFit: 'contain' }} />
      </div>

      <div ref={textRef} style={{ zIndex: 2, marginTop: '2rem', textAlign: 'center' }}>
        <h1 style={{ fontSize: '3rem', letterSpacing: '8px', textTransform: 'uppercase', background: 'linear-gradient(to right, #4facfe, #00f2fe)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Enter the World
        </h1>
        <p style={{ color: 'var(--text-secondary)', fontSize: '1.2rem', marginTop: '1rem' }}>Scroll to explore</p>
      </div>
    </section>
  );
}`,
  'WorldBiomes.tsx': `'use client';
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
              <span style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '0.9rem' }}>{u.difficulty}</span>
              <span style={{ padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.1)', borderRadius: '20px', fontSize: '0.9rem' }}>{u.missionCount} Missions</span>
            </div>
            <MagneticButton variant="primary" style={{ padding: '1rem 3rem', fontSize: '1.2rem' }}>{u.ctaText}</MagneticButton>
          </GlassCard>
        </section>
      ))}
    </div>
  );
}`,
  'DinoNest.tsx': `'use client';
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
      <GlassCard ref={nestRef} style={{ width: '90%', maxWidth: '1000px', padding: '5rem', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(0,0,0,0.5)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '3rem' }}>My Dino Nest</h2>
        <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap', justifyContent: 'center' }}>
          {/* Mockup of advanced stats */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Trophy size={32} color="#ffbe0b" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>Lvl 42</span><span style={{ color: 'var(--text-secondary)' }}>Current Evolution</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><TrendingUp size={32} color="#3a86ff" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>15,400</span><span style={{ color: 'var(--text-secondary)' }}>Total XP</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Heart size={32} color="#ff006e" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>Happy</span><span style={{ color: 'var(--text-secondary)' }}>Dino Mood</span></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}><Zap size={32} color="#00f5d4" /><span style={{ fontSize: '2rem', fontWeight: 'bold' }}>98%</span><span style={{ color: 'var(--text-secondary)' }}>Energy Level</span></div>
        </div>
      </GlassCard>
    </section>
  );
}`,
  'ArcadeCave.tsx': `'use client';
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
}`,
  'SandboxLaboratory.tsx': `'use client';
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
}`,
  'CommunityVillage.tsx': `'use client';
import React from 'react';
import GlassCard from '@/components/GlassCard';

export default function CommunityVillage({ community }: { community: any }) {
  return (
    <section style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', zIndex: 2 }}>
      <GlassCard style={{ maxWidth: '1000px', width: '90%', padding: '5rem', textAlign: 'center', background: 'rgba(0,0,0,0.4)' }}>
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: '#00f5d4' }}>{community.title}</h2>
        <p style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', marginBottom: '3rem' }}>{community.description}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center' }}>
          {community.features.map((f: string, i: number) => (
            <div key={i} style={{ padding: '2rem', background: 'rgba(255,255,255,0.02)', borderRadius: '20px', minWidth: '200px' }}>
              <h4 style={{ fontSize: '1.2rem' }}>{f}</h4>
            </div>
          ))}
        </div>
      </GlassCard>
    </section>
  );
}`,
  'ExpeditionBoard.tsx': `'use client';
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
}`
};

for (const [filename, content] of Object.entries(components)) {
  fs.writeFileSync(path.join(dir, filename), content);
  console.log('Created ' + filename);
}
