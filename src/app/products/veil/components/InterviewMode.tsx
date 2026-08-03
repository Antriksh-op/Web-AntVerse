'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import { CheckCircle2 } from 'lucide-react';

const interviewFeatures = [
  "Technical Interview Practice",
  "Mock Interviews",
  "Concept Revision",
  "AI Feedback",
  "Communication Improvement",
  "Personalized Preparation"
];

export default function InterviewMode() {
  return (
    <div className={styles.section} style={{ padding: '8rem 2rem' }}>
      <div className={styles.glassPanel} style={{ padding: '4rem', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left - Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(6, 182, 212, 0.1)', padding: '0.5rem 1rem', borderRadius: '50px', marginBottom: '1.5rem', border: '1px solid rgba(6, 182, 212, 0.2)' }}>
            <span style={{ color: '#06b6d4', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>EXCLUSIVE FEATURE</span>
          </div>
          
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem', lineHeight: 1.1 }}>
            Walk Into Every Interview<br/>
            <span className={styles.veilTextAccent}>With Confidence.</span>
          </h2>
          
          <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', marginBottom: '1rem' }}>
            Interview Mode is built to help you prepare for technical and professional interviews through intelligent practice, concept review, personalized mock interviews, and real-time guidance.
          </p>
          <p style={{ fontSize: '1.15rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', marginBottom: '2.5rem' }}>
            Whether you're preparing for software engineering, electrical engineering, data science, or other professional roles, Veil helps you build confidence and improve your responses before the real interview.
          </p>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            {interviewFeatures.map((feat, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <CheckCircle2 size={18} color="#10b981" />
                <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 500 }}>{feat}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right - UI Mockup */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          style={{ position: 'relative', height: '400px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          <div className={styles.glassPanel} style={{ width: '100%', height: '100%', background: 'rgba(0,15,15,0.6)', border: '1px solid rgba(16, 185, 129, 0.3)', padding: '2rem', display: 'flex', flexDirection: 'column' }}>
            <div style={{ borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontWeight: 600, color: '#10b981' }}>Interview Mode Active</span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#10b981' }} />
              </div>
            </div>
            
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', alignSelf: 'flex-start', maxWidth: '80%' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>Let's begin the mock interview. Could you explain the difference between a mutex and a semaphore?</p>
              </div>
              <div style={{ background: 'rgba(16, 185, 129, 0.1)', border: '1px solid rgba(16, 185, 129, 0.2)', padding: '1rem', borderRadius: '8px', alignSelf: 'flex-end', maxWidth: '80%' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.9)' }}>A mutex is a locking mechanism used to synchronize access to a resource... [Recording]</p>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '8px', alignSelf: 'flex-start', maxWidth: '80%' }}>
                <p style={{ margin: 0, fontSize: '0.9rem', color: 'rgba(255,255,255,0.8)' }}>
                  <span style={{ color: '#06b6d4', fontWeight: 600 }}>Feedback:</span> Good start. Try to mention that a mutex is ownership-based whereas a semaphore is a signaling mechanism.
                </p>
              </div>
            </div>
          </div>
          
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, rgba(16,185,129,0.1) 0%, transparent 60%)', pointerEvents: 'none' }} />
        </motion.div>
        
      </div>
    </div>
  );
}
