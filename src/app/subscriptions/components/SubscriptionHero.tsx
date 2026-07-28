'use client';

import React from 'react';
import { motion } from 'framer-motion';
import MagneticButton from '@/components/MagneticButton';

const floatingCards = [
  { id: 1, title: 'Aether', subtitle: 'Version 1.2', top: '15%', left: '10%', delay: 0 },
  { id: 2, title: 'Veil', subtitle: 'Privacy First', top: '65%', left: '15%', delay: 1.5 },
  { id: 3, title: 'DinoX', subtitle: 'Academy', top: '25%', right: '12%', delay: 0.8 },
  { id: 4, title: 'Future Product', subtitle: 'Coming Soon', top: '70%', right: '18%', delay: 2.2 },
];

export default function SubscriptionHero() {
  const handleScrollToPlans = () => {
    const plansSection = document.getElementById('pricing-plans');
    if (plansSection) {
      plansSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section style={{
      position: 'relative',
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem',
      textAlign: 'center',
      zIndex: 1
    }}>
      {/* Floating Background Cards */}
      {floatingCards.map((card) => (
        <motion.div
          key={card.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: [0.2, 0.4, 0.2],
            y: [0, -15, 0],
            x: [0, 10, 0]
          }}
          transition={{ 
            opacity: { duration: 4, repeat: Infinity, delay: card.delay },
            y: { duration: 6, repeat: Infinity, ease: 'easeInOut', delay: card.delay },
            x: { duration: 7, repeat: Infinity, ease: 'easeInOut', delay: card.delay }
          }}
          style={{
            position: 'absolute',
            top: card.top,
            left: card.left,
            right: card.right,
            padding: '1rem 1.5rem',
            background: 'rgba(255, 255, 255, 0.03)',
            backdropFilter: 'blur(8px)',
            WebkitBackdropFilter: 'blur(8px)',
            borderRadius: '16px',
            border: '1px solid rgba(255, 255, 255, 0.05)',
            boxShadow: '0 8px 32px rgba(0, 0, 0, 0.1)',
            zIndex: 0,
            pointerEvents: 'none'
          }}
        >
          <h4 style={{ margin: 0, fontSize: '1rem', fontWeight: 600, color: 'rgba(255,255,255,0.8)' }}>{card.title}</h4>
          <p style={{ margin: 0, fontSize: '0.8rem', color: 'rgba(255,255,255,0.5)' }}>{card.subtitle}</p>
        </motion.div>
      ))}

      {/* Main Hero Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ zIndex: 2, maxWidth: '800px' }}
      >
        <h1 style={{
          fontSize: 'clamp(3rem, 6vw, 5.5rem)',
          fontWeight: 700,
          lineHeight: 1.1,
          marginBottom: '1.5rem',
          letterSpacing: '-0.02em',
          background: 'linear-gradient(135deg, #fff 0%, rgba(255,255,255,0.7) 100%)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
        }}>
          One Subscription.<br />
          <span style={{
            background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>Endless Possibilities.</span>
        </h1>

        <p style={{
          fontSize: 'clamp(1.1rem, 2vw, 1.3rem)',
          color: 'rgba(255, 255, 255, 0.7)',
          marginBottom: '3rem',
          lineHeight: 1.6,
          maxWidth: '700px',
          margin: '0 auto 3rem auto'
        }}>
          Subscribe once and instantly access a growing ecosystem of premium software, exclusive experiences, continuous updates, and future innovations—all under one account.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <MagneticButton variant="primary" onClick={handleScrollToPlans} style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            View Plans
          </MagneticButton>
          <MagneticButton variant="glass" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            Explore Ecosystem
          </MagneticButton>
        </div>
      </motion.div>
    </section>
  );
}
