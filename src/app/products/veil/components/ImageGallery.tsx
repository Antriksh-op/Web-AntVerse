'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from '../veil.module.css';

const mockups = [
  {
    title: "Ambient Mode",
    component: (
      <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '400px', height: '60px', background: 'rgba(0,10,10,0.8)', border: '1px solid rgba(16, 185, 129, 0.4)', borderRadius: '30px', display: 'flex', alignItems: 'center', padding: '0 20px', gap: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
          <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'radial-gradient(circle, #10b981 0%, transparent 70%)', animation: 'pulse 2s infinite' }} />
          <div style={{ flex: 1, height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px' }} />
        </div>
      </div>
    )
  },
  {
    title: "Document Analysis",
    component: (
      <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
        <div style={{ width: '600px', height: '400px', background: 'rgba(0,10,10,0.8)', border: '1px solid rgba(6, 182, 212, 0.3)', borderRadius: '16px', display: 'flex', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
          <div style={{ width: '250px', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '20px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ height: '30px', background: 'rgba(255,255,255,0.05)', borderRadius: '6px' }} />
            <div style={{ height: '10px', width: '80%', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }} />
            <div style={{ height: '10px', width: '60%', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }} />
            <div style={{ height: '10px', width: '90%', background: 'rgba(255,255,255,0.05)', borderRadius: '4px' }} />
          </div>
          <div style={{ flex: 1, padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px', justifyContent: 'flex-end' }}>
            <div style={{ alignSelf: 'flex-end', background: 'rgba(6, 182, 212, 0.1)', padding: '15px', borderRadius: '12px', border: '1px solid rgba(6, 182, 212, 0.2)', width: '80%' }}>
              <div style={{ height: '8px', background: 'rgba(255,255,255,0.2)', borderRadius: '4px', marginBottom: '8px' }} />
              <div style={{ height: '8px', width: '70%', background: 'rgba(255,255,255,0.2)', borderRadius: '4px' }} />
            </div>
            <div style={{ height: '50px', background: 'rgba(255,255,255,0.05)', borderRadius: '25px', border: '1px solid rgba(255,255,255,0.1)' }} />
          </div>
        </div>
      </div>
    )
  },
  {
    title: "Stealth Overlay",
    component: (
      <div style={{ width: '100%', height: '100%', display: 'flex', justifyContent: 'flex-end', alignItems: 'flex-end', padding: '40px' }}>
        <div style={{ width: '350px', height: '500px', background: 'rgba(0,5,5,0.6)', backdropFilter: 'blur(20px)', border: '1px solid rgba(16, 185, 129, 0.2)', borderRadius: '16px', display: 'flex', flexDirection: 'column', padding: '20px', gap: '15px', boxShadow: '0 20px 50px rgba(0,0,0,0.5)' }}>
          <div style={{ height: '40px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
            <div style={{ width: '60px', height: '20px', background: 'rgba(255,255,255,0.1)', borderRadius: '4px' }} />
            <div style={{ width: '20px', height: '20px', borderRadius: '50%', border: '2px solid rgba(16, 185, 129, 0.5)' }} />
          </div>
          <div style={{ flex: 1 }} />
          <div style={{ height: '60px', background: 'rgba(255,255,255,0.05)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
        </div>
      </div>
    )
  }
];

export default function ImageGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className={styles.section} style={{ padding: '4rem 2rem 8rem 2rem' }}>
      <div className={styles.headerSection}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '3rem', fontWeight: 700, margin: 0 }}>Configurable Workspace</h2>
          <span style={{ 
            background: 'rgba(6, 182, 212, 0.15)', 
            color: '#06b6d4', 
            padding: '0.25rem 0.75rem', 
            borderRadius: '50px', 
            fontSize: '0.85rem',
            fontWeight: 600,
            border: '1px solid rgba(6, 182, 212, 0.3)',
            whiteSpace: 'nowrap'
          }}>
            Coming in Future Updates
          </span>
        </div>
        <p className={styles.subtitle}>
          Adapt Veil to your unique workflow. It can be a minimalist bar, a detailed sidebar, or a sprawling workspace.
        </p>
      </div>

      <div style={{ width: '100%', maxWidth: '1000px', margin: '0 auto', height: '600px', position: 'relative', borderRadius: '20px', overflow: 'hidden', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)' }}>
        
        {/* Background Grid Pattern */}
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)', backgroundSize: '50px 50px', opacity: 0.5 }} />

        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            transition={{ duration: 0.5 }}
            style={{ position: 'absolute', inset: 0, zIndex: 10 }}
          >
            {mockups[currentIndex].component}
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
        <div style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '1rem', zIndex: 20, background: 'rgba(0,0,0,0.5)', padding: '0.5rem', borderRadius: '30px', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)' }}>
          {mockups.map((mockup, idx) => (
            <div 
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              style={{ 
                padding: '0.5rem 1.5rem', 
                borderRadius: '20px', 
                cursor: 'pointer',
                background: currentIndex === idx ? 'rgba(255,255,255,0.1)' : 'transparent',
                color: currentIndex === idx ? '#fff' : 'rgba(255,255,255,0.5)',
                transition: 'all 0.3s ease',
                fontSize: '0.9rem',
                fontWeight: 500
              }}
            >
              {mockup.title}
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes pulse {
          0% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0.4); }
          70% { box-shadow: 0 0 0 10px rgba(16, 185, 129, 0); }
          100% { box-shadow: 0 0 0 0 rgba(16, 185, 129, 0); }
        }
      `}} />
    </div>
  );
}
