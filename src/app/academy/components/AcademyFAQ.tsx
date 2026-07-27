'use client';
import React, { useState } from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AcademyFAQ({ faq }: { faq: any[] }) {
  const [open, setOpen] = useState<number | null>(null);

  if (!faq || faq.length === 0) return null;

  return (
    <Section style={{ padding: '4rem 0' }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', textAlign: 'center' }}>Frequently Asked Questions</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', maxWidth: '800px', margin: '0 auto' }}>
        {faq.map((item, i) => (
          <GlassCard key={i} style={{ padding: '0', overflow: 'hidden' }}>
            <button 
              onClick={() => setOpen(open === i ? null : i)}
              style={{ width: '100%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1.5rem', background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', textAlign: 'left' }}
            >
              <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>{item.question}</span>
              {open === i ? <Minus size={20} color="var(--text-secondary)" /> : <Plus size={20} color="var(--text-secondary)" />}
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  style={{ overflow: 'hidden' }}
                >
                  <div style={{ padding: '0 1.5rem 1.5rem 1.5rem', color: 'var(--text-secondary)', lineHeight: '1.6' }}>
                    {item.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </GlassCard>
        ))}
      </div>
    </Section>
  );
}