'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import { BrainCircuit, FileText, Sparkles, MessageSquare } from 'lucide-react';

const capabilities = [
  {
    icon: <BrainCircuit size={28} color="#10b981" />,
    title: "Persistent AI Memory",
    desc: "Veil remembers your workflow, referencing past interactions to provide deeply contextual assistance."
  },
  {
    icon: <FileText size={28} color="#10b981" />,
    title: "PDF Understanding",
    desc: "Upload, analyze, and extract insights from complex documents instantly."
  },
  {
    icon: <Sparkles size={28} color="#10b981" />,
    title: "Gemini Integration",
    desc: "Bring your own API key or use supported AntVerse experiences for maximum power."
  },
  {
    icon: <MessageSquare size={28} color="#10b981" />,
    title: "Natural Conversations",
    desc: "Fast. Context aware. Personal. Built for how humans actually think and work."
  }
];

export default function AiCapabilities() {
  return (
    <div className={styles.section}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>AI Capabilities</h2>
        <p className={styles.subtitle}>
          Uncompromised intelligence, delivered instantly.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {capabilities.map((cap, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.8, delay: idx * 0.15, ease: 'easeOut' }}
            className={styles.glassPanel}
            style={{ 
              padding: '2.5rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.25rem',
              borderTop: '1px solid rgba(16, 185, 129, 0.3)'
            }}
          >
            {cap.icon}
            <h3 style={{ fontSize: '1.4rem', fontWeight: 600, color: '#fff' }}>{cap.title}</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', lineHeight: 1.6 }}>{cap.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
