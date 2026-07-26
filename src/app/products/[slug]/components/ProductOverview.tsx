import React from 'react';
import { motion } from 'framer-motion';
import { ProductOverview as ProductOverviewType } from '@/types/product-config';
import Section from '@/components/Section';

export default function ProductOverview({ overview }: { overview: ProductOverviewType }) {
  return (
    <Section style={{ padding: '6rem 1rem', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', fontWeight: 600 }}>
          {overview.title}
        </h2>
        <p style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', lineHeight: 1.8, marginBottom: '2rem' }}>
          {overview.description}
        </p>
        <div style={{ padding: '1.5rem', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid var(--glass-border)' }}>
          <h4 style={{ fontSize: '0.9rem', color: 'var(--accent-blue)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '0.5rem' }}>
            Who is it for?
          </h4>
          <p style={{ color: 'var(--text-primary)' }}>{overview.targetAudience}</p>
        </div>
      </motion.div>
    </Section>
  );
}
