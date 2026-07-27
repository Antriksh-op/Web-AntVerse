'use client';
import React from 'react';
import Section from '@/components/Section';
import { motion } from 'framer-motion';

export default function AcademyStats({ stats }: { stats: any[] }) {
  if (!stats || stats.length === 0) return null;
  return (
    <Section style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{ 
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '40px',
          padding: '4rem',
          boxShadow: '0 20px 40px rgba(0,0,0,0.5)'
        }}
      >
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '4rem', textAlign: 'center' }}>
          {stats.map((s, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, type: 'spring' }}
              style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative' }}
            >
              <div style={{ fontSize: '4rem', fontWeight: '900', background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', filter: 'drop-shadow(0 0 10px rgba(0,242,254,0.3))' }}>
                {s.value}<span style={{ fontSize: '2.5rem' }}>{s.suffix}</span>
              </div>
              <div style={{ color: '#a0a0a0', textTransform: 'uppercase', letterSpacing: '2px', fontSize: '1rem', fontWeight: 'bold' }}>{s.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </Section>
  );
}