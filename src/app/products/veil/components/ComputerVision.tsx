'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import { Scan, Eye, Mic, MonitorSmartphone } from 'lucide-react';

export default function ComputerVision() {
  return (
    <div className={styles.section} style={{ padding: '4rem 2rem' }}>
      <div className={styles.headerSection}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>Computer Vision</h2>
          <span style={{ 
            background: 'rgba(16, 185, 129, 0.15)', 
            color: '#10b981', 
            padding: '0.25rem 0.75rem', 
            borderRadius: '50px', 
            fontSize: '0.85rem',
            fontWeight: 600,
            border: '1px solid rgba(16, 185, 129, 0.3)',
            whiteSpace: 'nowrap'
          }}>
            Future Update
          </span>
        </div>
        <p className={styles.subtitle}>
          The next evolution of Veil. Total context awareness powered by real-time screen and audio processing.
        </p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4rem', alignItems: 'center' }}>
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            style={{ flex: 1, minWidth: '300px' }}
          >
            <h3 style={{ fontSize: '2rem', fontWeight: 700, marginBottom: '1.5rem' }}>
              Zero-Prompt Assistance
            </h3>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              With Computer Vision, Veil will be able to see your live screen and listen to active meeting audio. During an interview or complex task, Veil automatically detects questions and context without you ever typing a prompt.
            </p>
            <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', lineHeight: 1.8 }}>
              Answers, suggestions, and relevant data will simply appear seamlessly in your ambient workspace exactly when you need them.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8 }}
            style={{ flex: 1, minWidth: '350px', position: 'relative' }}
          >
            <div className={styles.glassPanel} style={{ padding: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem', alignItems: 'center' }}>
              <div style={{ position: 'relative', width: '120px', height: '120px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                <div style={{ position: 'absolute', inset: 0, border: '2px dashed rgba(6, 182, 212, 0.4)', borderRadius: '50%', animation: 'spin 10s linear infinite' }} />
                <div style={{ position: 'absolute', inset: 10, border: '2px solid rgba(16, 185, 129, 0.2)', borderRadius: '50%' }} />
                <Eye size={40} color="#10b981" />
              </div>
              <div style={{ display: 'flex', gap: '2rem', width: '100%', justifyContent: 'center' }}>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                    <MonitorSmartphone size={24} color="#06b6d4" />
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Screen Context</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                    <Mic size={24} color="#06b6d4" />
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Audio Stream</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.05)', padding: '1rem', borderRadius: '12px' }}>
                    <Scan size={24} color="#06b6d4" />
                  </div>
                  <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.5)' }}>Auto Analysis</span>
                </div>
              </div>
            </div>
            
            {/* Ambient glows */}
            <div style={{ position: 'absolute', top: '10%', right: '-5%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: -1 }} />
            <div style={{ position: 'absolute', bottom: '10%', left: '-5%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: -1 }} />
          </motion.div>
        </div>
      </div>
      
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
