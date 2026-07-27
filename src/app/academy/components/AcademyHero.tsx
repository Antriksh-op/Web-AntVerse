'use client';
import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/MagneticButton';
import Section from '@/components/Section';

export default function AcademyHero({ config }: { config: any }) {
  return (
    <Section style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', paddingTop: '8rem' }}>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9, filter: 'blur(20px)' }}
        animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1, ease: 'easeOut' }}
        style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(40px)',
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: '40px',
          padding: '4rem 2rem',
          maxWidth: '900px',
          width: '90%',
          boxShadow: '0 30px 60px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
        }}
      >
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          style={{ 
            display: 'inline-block', 
            padding: '0.5rem 1rem', 
            background: 'rgba(255,255,255,0.1)', 
            borderRadius: '20px', 
            fontSize: '0.9rem', 
            textTransform: 'uppercase', 
            letterSpacing: '2px', 
            marginBottom: '2rem',
            color: '#a0a0a0'
          }}
        >
          {config.title}
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          style={{ 
            fontSize: 'clamp(3rem, 6vw, 6rem)', 
            fontWeight: '900', 
            lineHeight: '1.1',
            marginBottom: '1.5rem', 
            background: 'linear-gradient(135deg, #fff 0%, #888 100%)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.2))'
          }}
        >
          {config.subtitle}
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          style={{ fontSize: '1.25rem', color: '#a0a0a0', maxWidth: '700px', margin: '0 auto 3rem auto', lineHeight: '1.8' }}
        >
          {config.description}
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}
        >
          <MagneticButton variant="primary" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', background: 'linear-gradient(45deg, #4facfe 0%, #00f2fe 100%)', border: 'none' }}>
            {config.primaryCta.text}
          </MagneticButton>
          <MagneticButton variant="glass" style={{ padding: '1.2rem 2.5rem', fontSize: '1.1rem', background: 'rgba(255,255,255,0.05)' }}>
            {config.secondaryCta.text}
          </MagneticButton>
        </motion.div>
      </motion.div>
    </Section>
  );
}