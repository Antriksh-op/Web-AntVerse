'use client';
import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/MagneticButton';
import Section from '@/components/Section';

export default function AcademyHero({ config }: { config: any }) {
  return (
    <Section style={{ paddingTop: '8rem', paddingBottom: '4rem', textAlign: 'center' }}>
      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ fontSize: '4rem', fontWeight: 'bold', marginBottom: '1rem', background: 'linear-gradient(to right, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        {config.title}
      </motion.h1>
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        style={{ fontSize: '2rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}
      >
        {config.subtitle}
      </motion.h2>
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        style={{ fontSize: '1.2rem', color: 'var(--text-secondary)', maxWidth: '800px', margin: '0 auto 3rem auto', lineHeight: '1.6' }}
      >
        {config.description}
      </motion.p>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        style={{ display: 'flex', gap: '1rem', justifyContent: 'center' }}
      >
        <MagneticButton variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          {config.primaryCta.text}
        </MagneticButton>
        <MagneticButton variant="glass" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
          {config.secondaryCta.text}
        </MagneticButton>
      </motion.div>
    </Section>
  );
}