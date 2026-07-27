'use client';
import React from 'react';
import Section from '@/components/Section';
import MagneticButton from '@/components/MagneticButton';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function AcademyCTA({ cta }: { cta: any }) {
  if (!cta) return null;
  return (
    <Section style={{ padding: '8rem 0 12rem 0', position: 'relative', zIndex: 2 }}>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        style={{ 
          padding: '6rem 3rem', 
          textAlign: 'center', 
          background: 'linear-gradient(135deg, rgba(0,242,254,0.1), rgba(0,0,0,0.4))',
          backdropFilter: 'blur(30px)',
          borderRadius: '40px',
          border: '1px solid rgba(0,242,254,0.2)',
          boxShadow: '0 30px 60px rgba(0,0,0,0.6), inset 0 0 40px rgba(0,242,254,0.05)'
        }}
      >
        <motion.h2 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          style={{ fontSize: '3.5rem', marginBottom: '3rem', fontWeight: 'bold' }}
        >
          {cta.title}
        </motion.h2>
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <Link href={cta.primaryLink} style={{ textDecoration: 'none' }}>
            <MagneticButton variant="primary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', background: 'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)', border: 'none' }}>
              {cta.primaryText}
            </MagneticButton>
          </Link>
          <Link href={cta.secondaryLink} style={{ textDecoration: 'none' }}>
            <MagneticButton variant="glass" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)' }}>
              {cta.secondaryText}
            </MagneticButton>
          </Link>
        </motion.div>
      </motion.div>
    </Section>
  );
}