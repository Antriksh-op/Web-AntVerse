'use client';

import React from 'react';
import { motion } from 'framer-motion';
import GlassCard from '@/components/GlassCard';
import { Check } from 'lucide-react';
import Link from 'next/link';

export default function TwoWaysToJoin() {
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
        Two ways to join.
      </h2>

      <div style={{
        display: 'flex',
        flexDirection: 'row',
        gap: '4rem',
        alignItems: 'stretch',
        justifyContent: 'center',
        width: '100%',
        maxWidth: '1000px',
        position: 'relative',
        flexWrap: 'wrap'
      }}>
        {/* Left Card */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          style={{ flex: '1 1 400px', zIndex: 2 }}
        >
          <GlassCard style={{ height: '100%', padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem' }}>
              Purchase Individual License
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem', minHeight: '3rem' }}>
              Perfect if you only need one specific product.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['One-time purchase', 'Lifetime ownership', 'Product-specific updates', 'No recurring subscription'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
                  <Check size={18} style={{ color: 'var(--accent-blue)' }} />
                  {item}
                </li>
              ))}
            </ul>

            <div style={{ 
              padding: '1.5rem', 
              background: 'rgba(255, 255, 255, 0.03)', 
              borderRadius: '12px',
              border: '1px solid rgba(255,255,255,0.05)',
              marginBottom: '2rem'
            }}>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' }}>
                "Buy only Aether.<br />Own it forever."
              </p>
            </div>

            <Link href="/products" style={{
              display: 'block',
              width: '100%',
              padding: '1rem',
              textAlign: 'center',
              background: 'rgba(255, 255, 255, 0.05)',
              color: '#fff',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 500,
              border: '1px solid rgba(255,255,255,0.1)',
              transition: 'all 0.2s ease'
            }} className="hover:bg-white/10">
              View Products
            </Link>
          </GlassCard>
        </motion.div>

        {/* Energy Bridge (Desktop only) */}
        <div style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '4rem',
          height: '2px',
          zIndex: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }} className="hidden md:flex">
          <motion.div 
            style={{
              width: '100%',
              height: '100%',
              background: 'linear-gradient(90deg, transparent, var(--accent-blue), transparent)',
              boxShadow: '0 0 20px var(--accent-blue)'
            }}
            animate={{
              opacity: [0.3, 1, 0.3],
              scaleX: [0.8, 1.2, 0.8]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        </div>

        {/* Right Card */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          style={{ flex: '1 1 400px', zIndex: 2 }}
        >
          <GlassCard style={{ 
            height: '100%', 
            padding: '2.5rem',
            border: '1px solid rgba(79, 172, 254, 0.3)',
            boxShadow: '0 0 30px rgba(79, 172, 254, 0.1)'
          }}>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 600, marginBottom: '1rem', color: 'var(--accent-blue)' }}>
              Subscribe to AntVerse
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.7)', marginBottom: '2rem', minHeight: '3rem' }}>
              Unlock the complete ecosystem through a single subscription.
            </p>

            <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 2rem 0', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {['Multiple premium products', 'Future software included according to your tier', 'Unified account', 'Continuous updates', 'Growing value over time'].map((item, i) => (
                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
                  <Check size={18} style={{ color: 'var(--accent-blue)' }} />
                  {item}
                </li>
              ))}
            </ul>

            <div style={{ 
              padding: '1.5rem', 
              background: 'rgba(79, 172, 254, 0.05)', 
              borderRadius: '12px',
              border: '1px solid rgba(79, 172, 254, 0.1)',
              marginBottom: '2rem'
            }}>
              <p style={{ margin: 0, color: 'rgba(255,255,255,0.6)', fontStyle: 'italic' }}>
                "Access Aether. Veil. DinoX. And every future innovation included with your subscription."
              </p>
            </div>

            <a href="#pricing-plans" style={{
              display: 'block',
              width: '100%',
              padding: '1rem',
              textAlign: 'center',
              background: 'rgba(79, 172, 254, 0.1)',
              color: 'var(--accent-blue)',
              textDecoration: 'none',
              borderRadius: '8px',
              fontWeight: 500,
              border: '1px solid rgba(79, 172, 254, 0.2)',
              transition: 'all 0.2s ease'
            }} className="hover:bg-[rgba(79,172,254,0.2)]">
              View All Plans
            </a>
          </GlassCard>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.6 }}
        style={{
          marginTop: '4rem',
          textAlign: 'center',
          color: 'rgba(255, 255, 255, 0.7)'
        }}
      >
        <p style={{ fontSize: '1.2rem', fontWeight: 500, color: '#fff', marginBottom: '0.5rem' }}>Not sure?</p>
        <p>Start with one product today.<br />Upgrade to AntVerse whenever you're ready.</p>
      </motion.div>
    </section>
  );
}
