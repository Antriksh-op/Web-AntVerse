'use client';
import React, { useState } from 'react';
import Section from '@/components/Section';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AcademyFAQ({ faq }: { faq: any[] }) {
  const [open, setOpen] = useState<number | null>(null);

  if (!faq || faq.length === 0) return null;

  return (
    <Section style={{ padding: '8rem 0', position: 'relative', zIndex: 2 }}>
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ fontSize: '3rem', marginBottom: '4rem', textAlign: 'center', background: 'linear-gradient(90deg, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}
      >
        Frequently Asked Questions
      </motion.h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', maxWidth: '800px', margin: '0 auto' }}>
        {faq.map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            style={{ 
              background: 'rgba(255, 255, 255, 0.02)',
              backdropFilter: 'blur(30px)',
              border: '1px solid rgba(255, 255, 255, 0.05)',
              borderRadius: '20px',
              overflow: 'hidden'
            }}
          >
            <button 
              onClick={() => setOpen(open === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem 2rem', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}
            >
              <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>{item.question}</span>
              {open === i ? <Minus size={20} color="#00f2fe" /> : <Plus size={20} color="#00f2fe" />}
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ padding: '0 2rem 2rem 2rem', color: '#a0a0a0', lineHeight: '1.8', fontSize: '1.1rem' }}>
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}