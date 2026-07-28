'use client';
import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/GlassCard';
import { Shield, BookOpen, Crown } from 'lucide-react';
import Section from '@/components/Section';

const courseTiers = [
  {
    name: 'Free',
    icon: <BookOpen size={24} />,
    color: 'rgba(156, 163, 175, 1)',
    desc: 'Introductory courses to get you started.',
    examples: ['Getting Started with AntVerse']
  },
  {
    name: 'Basic',
    icon: <Shield size={24} />,
    color: 'rgba(59, 130, 246, 1)',
    desc: 'Core fundamentals and intermediate skills.',
    examples: ['Web Development Basics']
  },
  {
    name: 'Professional',
    icon: <Crown size={24} />,
    color: 'rgba(217, 70, 239, 1)',
    desc: 'Advanced, enterprise-grade training and certification.',
    examples: ['DinoX (Security Unleashed)', 'Aether Architecture']
  }
];

export default function CourseTiers() {
  return (
    <Section style={{ padding: '6rem 2rem', position: 'relative', zIndex: 10 }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3rem)', fontWeight: 700, marginBottom: '1rem' }}>
          Academy Course Tiers
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto' }}>
          From your first line of code to mastering enterprise security with DinoX, choose the path that fits you.
        </p>
      </div>

      <div style={{ 
        display: 'flex', 
        gap: '2rem', 
        flexWrap: 'wrap', 
        justifyContent: 'center',
        maxWidth: '1200px',
        margin: '0 auto'
      }}>
        {courseTiers.map((tier, i) => (
          <motion.div
            key={tier.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            style={{ flex: '1 1 300px' }}
          >
            <GlassCard style={{
              height: '100%',
              padding: '2.5rem',
              borderColor: tier.color.replace('1)', '0.3)'),
              boxShadow: `0 0 30px ${tier.color.replace('1)', '0.1)')}`,
              display: 'flex',
              flexDirection: 'column'
            }}>
              <div style={{ 
                width: '50px', height: '50px', 
                borderRadius: '12px', 
                background: tier.color.replace('1)', '0.1)'),
                color: tier.color,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginBottom: '1.5rem',
                border: `1px solid ${tier.color.replace('1)', '0.3)')}`
              }}>
                {tier.icon}
              </div>
              <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: tier.color, marginBottom: '1rem' }}>
                {tier.name} Tier
              </h3>
              <p style={{ color: 'rgba(255,255,255,0.7)', marginBottom: '2rem', flex: 1 }}>
                {tier.desc}
              </p>
              
              <div>
                <h4 style={{ fontSize: '0.9rem', textTransform: 'uppercase', letterSpacing: '1px', color: 'rgba(255,255,255,0.4)', marginBottom: '1rem' }}>
                  Includes
                </h4>
                <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {tier.examples.map((ex, j) => (
                    <li key={j} style={{ 
                      color: 'rgba(255,255,255,0.9)', 
                      fontWeight: ex.includes('DinoX') ? 600 : 400,
                      textShadow: ex.includes('DinoX') ? `0 0 10px ${tier.color.replace('1)', '0.5)')}` : 'none',
                      background: ex.includes('DinoX') ? tier.color.replace('1)', '0.15)') : 'transparent',
                      padding: ex.includes('DinoX') ? '0.5rem 1rem' : '0 1rem',
                      borderRadius: '8px',
                      border: ex.includes('DinoX') ? `1px solid ${tier.color.replace('1)', '0.3)')}` : 'none'
                    }}>
                      {ex}
                    </li>
                  ))}
                </ul>
              </div>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
