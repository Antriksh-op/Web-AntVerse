'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Rocket, Monitor, Zap, Shield, Headset } from 'lucide-react';
import GlassCard from '@/components/GlassCard';

const features = [
  {
    icon: <Layers size={24} />,
    title: 'Growing Ecosystem',
    desc: 'Every new release adds more value to your subscription.'
  },
  {
    icon: <Rocket size={24} />,
    title: 'Continuous Innovation',
    desc: 'Always stay on the newest versions with regular updates and improvements.'
  },
  {
    icon: <Monitor size={24} />,
    title: 'Unified Experience',
    desc: 'One account. One dashboard. One ecosystem.'
  },
  {
    icon: <Zap size={24} />,
    title: 'Early Access',
    desc: 'Experience upcoming products and features before general release.'
  },
  {
    icon: <Shield size={24} />,
    title: 'Enterprise Security',
    desc: 'Top-tier privacy and security across all AntVerse applications.'
  },
  {
    icon: <Headset size={24} />,
    title: 'Priority Support',
    desc: 'Get fast, dedicated assistance whenever you need it.'
  }
];

export default function WhyAntVerse() {
  return (
    <section style={{
      position: 'relative',
      padding: '8rem 2rem',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      zIndex: 1
    }}>
      <h2 style={{
        fontSize: 'clamp(2rem, 4vw, 3rem)',
        fontWeight: 600,
        marginBottom: '4rem',
        textAlign: 'center'
      }}>
        Why AntVerse?
      </h2>

      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
        gap: '2rem',
        width: '100%',
        maxWidth: '1200px',
      }}>
        {features.map((feature, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <GlassCard 
              className="group"
              style={{ 
                height: '100%', 
                padding: '2.5rem 2rem',
                position: 'relative',
                overflow: 'hidden'
              }}
            >
              {/* Animated Border Highlight via CSS pseudo-elements / extra div */}
              <div 
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                style={{
                  background: 'radial-gradient(circle at center, rgba(79, 172, 254, 0.15) 0%, transparent 70%)',
                }}
              />
              
              <div style={{
                width: '50px',
                height: '50px',
                borderRadius: '12px',
                background: 'rgba(79, 172, 254, 0.1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--accent-blue)',
                marginBottom: '1.5rem',
                border: '1px solid rgba(79, 172, 254, 0.2)'
              }}>
                {feature.icon}
              </div>

              <h3 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: '1rem', color: '#fff' }}>
                {feature.title}
              </h3>
              
              <p style={{ color: 'rgba(255, 255, 255, 0.6)', lineHeight: 1.6 }}>
                {feature.desc}
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
