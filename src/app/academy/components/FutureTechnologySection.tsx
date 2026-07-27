'use client';
import React from 'react';
import Section from '@/components/Section';
import * as Icons from 'lucide-react';
import { motion } from 'framer-motion';

export default function FutureTechnologySection({ tech }: { tech: any[] }) {
  if (!tech || tech.length === 0) return null;
  return (
    <Section style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{
          background: 'rgba(255, 255, 255, 0.02)',
          backdropFilter: 'blur(30px)',
          border: '1px solid rgba(255, 255, 255, 0.05)',
          borderRadius: '40px',
          padding: '5rem 3rem',
        }}
      >
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center', background: 'linear-gradient(90deg, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
        >
          Research & Incubation
        </motion.h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
          {tech.map((t, i) => {
            const Icon = (Icons as any)[t.icon] || Icons.Zap;
            return (
              <motion.div 
                key={i} 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -5, background: 'rgba(255,255,255,0.05)' }}
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '1.5rem',
                  padding: '2.5rem',
                  borderRadius: '20px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  transition: 'background 0.3s ease'
                }}
              >
                <div style={{ 
                  color: '#00f2fe', 
                  background: 'rgba(0,242,254,0.1)',
                  padding: '1rem',
                  borderRadius: '15px',
                  display: 'inline-flex',
                  alignSelf: 'flex-start'
                }}>
                  <Icon size={28} />
                </div>
                <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{t.title}</h3>
                <p style={{ color: '#a0a0a0', lineHeight: '1.6' }}>{t.description}</p>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Section>
  );
}