'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';

export default function Pricing() {
  return (
    <div id="veil-pricing" className={styles.section} style={{ padding: '8rem 2rem' }}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>In-App Purchase</h2>
        <p className={styles.subtitle} style={{ maxWidth: '700px', margin: '0 auto' }}>
          Veil is free to download. After opening Veil and signing up, you will need to purchase a 1 Month Subscription to activate your account.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <div className={styles.glassPanel} style={{ 
          maxWidth: '650px', 
          width: '100%',
          padding: '3rem 2.5rem', 
          display: 'flex', 
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden',
          border: '1px solid rgba(239, 68, 68, 0.2)'
        }}>
          {/* Subtle glow behind the card content */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(239,68,68,0.1) 0%, transparent 70%)', filter: 'blur(30px)' }} />

          <h3 style={{ fontSize: '2rem', fontWeight: 700, color: '#fff', marginBottom: '1rem', textAlign: 'center' }}>Subscription Required</h3>
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.8)', fontSize: '1.1rem', marginBottom: '1.5rem' }}>
            Price: <span style={{ color: '#fbbf24', fontWeight: 700 }}>199rs/month only</span>
          </p>

          <div style={{ background: 'rgba(0,0,0,0.3)', padding: '1.5rem', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.05)', marginBottom: '2rem' }}>
            <p style={{ color: '#fff', fontWeight: 600, marginBottom: '1rem' }}>To activate your subscription, please follow these steps:</p>
            <ol style={{ color: 'rgba(255,255,255,0.8)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.8rem', lineHeight: 1.6 }}>
              <li>Email us at <strong style={{ color: '#fff' }}>antverseofficial@gmail.com</strong> using the exact template below.</li>
              <li><strong style={{ color: '#fbbf24' }}>Important:</strong> Email us from the <u style={{ textUnderlineOffset: '4px' }}>exact same email address</u> you used to sign up for Veil!</li>
              <li>We will share a payment link or QR Code.</li>
              <li>After payment, we will manually grant you access.</li>
            </ol>
          </div>

          <div style={{ background: '#111', padding: '1.5rem', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.1)', fontFamily: 'monospace', fontSize: '0.9rem', color: 'rgba(255,255,255,0.7)' }}>
            <p style={{ marginBottom: '1rem', color: '#fff', fontWeight: 600 }}>Subject: Veil Subscription Activation</p>
            <p>Hello AntVerse Team,</p>
            <p style={{ marginTop: '1rem' }}>I would like to purchase a 1-month subscription for Veil.</p>
            <p style={{ marginTop: '0.5rem' }}>My Registered Email: [Your Email Here]</p>
            <p style={{ marginTop: '1rem' }}>Please send me the payment details.</p>
            <p style={{ marginTop: '0.5rem' }}>Thank you!</p>
          </div>
          
        </div>
      </motion.div>
    </div>
  );
}
