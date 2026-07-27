'use client';
import React from 'react';
import Section from '@/components/Section';
import MagneticButton from '@/components/MagneticButton';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function PlatformGrid({ platforms }: { platforms: any[] }) {
  if (!platforms || platforms.length === 0) return null;
  return (
    <Section id="platforms" style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{ fontSize: '3.5rem', marginBottom: '4rem', textAlign: 'center', background: 'linear-gradient(to right, #fff, #aaa)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        Learning Platforms
      </motion.h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '3rem', padding: '0 2rem' }}>
        {platforms.map((p, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ delay: i * 0.2 }}
            whileHover={{ y: -10 }}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '2rem', 
              alignItems: 'center', 
              textAlign: 'center',
              background: 'linear-gradient(145deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.01) 100%)',
              backdropFilter: 'blur(40px)',
              borderRadius: '30px',
              border: '1px solid rgba(255,255,255,0.1)',
              padding: '3rem 2rem',
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
            }}
          >
            {/* Inner Glow Hover Effect (CSS pseudo-element equivalent via absolute div) */}
            <motion.div 
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              style={{
                position: 'absolute',
                top: '-50%', left: '-50%', right: '-50%', bottom: '-50%',
                background: 'radial-gradient(circle at center, rgba(0,242,254,0.15) 0%, rgba(0,0,0,0) 50%)',
                zIndex: 0,
                pointerEvents: 'none'
              }}
            />

            {p.logo && (
              <div style={{ position: 'relative', zIndex: 1, width: '180px', height: '180px', borderRadius: '50%', overflow: 'hidden', background: 'rgba(0,0,0,0.4)', marginBottom: '1rem', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '2px solid rgba(255,255,255,0.1)', boxShadow: '0 15px 35px rgba(0,0,0,0.6), inset 0 0 20px rgba(0,242,254,0.1)' }}>
                <Image src={p.logo} alt={`${p.name} logo`} fill style={{ objectFit: 'contain', padding: '0.2rem' }} />
              </div>
            )}
            <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', flex: 1, width: '100%' }}>
              <div style={{ display: 'inline-block', alignSelf: 'center', padding: '0.4rem 1rem', background: 'rgba(0,242,254,0.1)', color: '#00f2fe', borderRadius: '20px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '2px', marginBottom: '1.5rem' }}>
                {p.category} • {p.status}
              </div>
              <h3 style={{ fontSize: '2.8rem', marginBottom: '1.5rem', fontWeight: 'bold' }}>{p.name}</h3>
              <p style={{ color: '#a0a0a0', lineHeight: '1.8', fontSize: '1.1rem', flex: 1 }}>{p.description}</p>
            </div>
            <Link href={p.link} style={{ position: 'relative', zIndex: 2, marginTop: '2rem', width: '100%', textDecoration: 'none' }}>
              <MagneticButton variant="primary" style={{ width: '100%', padding: '1.4rem', fontSize: '1.2rem', fontWeight: 'bold', background: 'linear-gradient(90deg, rgba(0,242,254,0.8) 0%, rgba(79,172,254,0.8) 100%)', border: '1px solid rgba(0,242,254,0.5)', borderRadius: '15px', color: '#fff', boxShadow: '0 10px 20px rgba(0,242,254,0.2)' }}>
                {p.ctaText}
              </MagneticButton>
            </Link>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}