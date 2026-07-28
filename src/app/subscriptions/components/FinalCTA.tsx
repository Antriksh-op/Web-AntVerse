'use client';
import React, { useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Section from '@/components/Section';
import styles from '../subscriptions.module.css';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';

export default function FinalCTA() {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { amount: 0.5 });
  const router = useRouter();

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (isInView) {
        window.dispatchEvent(new CustomEvent('tierHover', { detail: { color: 'rgba(217, 70, 239, 1)', overdrive: true } }));
      } else {
        window.dispatchEvent(new CustomEvent('tierHover', { detail: null }));
      }
    }
  }, [isInView]);

  return (
    <Section style={{ zIndex: 1, position: 'relative', marginTop: '10rem', marginBottom: '10rem' }}>
      <div ref={containerRef} style={{ textAlign: 'center', maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
        <h2 style={{ fontSize: '4rem', fontWeight: 800, background: 'linear-gradient(to right, #4facfe, #d946ef)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', lineHeight: 1.2 }}>
          Ready to become part of AntVerse?
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.8)', fontSize: '1.2rem', lineHeight: 1.6, maxWidth: '600px' }}>
          Join a growing ecosystem of software, learning, innovation, and community. Choose the membership that fits your journey and start building with AntVerse today.
        </p>
        <div style={{ display: 'flex', gap: '1.5rem', marginTop: '2rem' }}>
          <div onClick={() => {
            const el = document.getElementById('pricing-plans');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}>
            <MagneticButton variant="primary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
              Choose Your Membership
            </MagneticButton>
          </div>
          <div onClick={() => router.push('/products')}>
            <MagneticButton variant="secondary" style={{ padding: '1.2rem 3rem', fontSize: '1.1rem' }}>
              Explore Products
            </MagneticButton>
          </div>
        </div>
      </div>
    </Section>
  );
}
