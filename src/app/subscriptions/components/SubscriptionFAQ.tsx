'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { ChevronDown } from 'lucide-react';
import styles from '../subscriptions.module.css';

const faqs = [
  {
    question: "Can I cancel my subscription anytime?",
    answer: "Absolutely. There are no long-term lock-ins. You can cancel your membership at any time from your account settings, and you will retain access until the end of your billing cycle."
  },
  {
    question: "Will I continue receiving updates?",
    answer: "Yes! Your AntVerse membership ensures you get all future updates, new features, and improvements for the products included in your tier as long as your subscription is active."
  },
  {
    question: "Can I upgrade or downgrade my subscription?",
    answer: "Of course. You can seamlessly upgrade or downgrade your tier at any time. Upgrades will be prorated, so you only pay the difference for the remainder of your billing cycle."
  },
  {
    question: "Which membership is right for me?",
    answer: "If you want to explore the ecosystem, start with Free. For basic product usage, Standard is great. Plus unlocks more advanced tools. Pro is our most popular tier for complete access, and Apex is for those who want exclusive founder access and experimental features."
  },
  {
    question: "How are future products added?",
    answer: "When we launch new products in the AntVerse ecosystem, they are automatically placed into the appropriate membership tiers. Pro and Apex members generally get instant access to everything we build."
  },
  {
    question: "How do Academy courses work?",
    answer: "Academy courses are tiered just like our products. Free memberships get Free courses. Plus gets Basic courses. Pro and Apex get full access to all Professional courses, including deep dives like DinoX."
  },
  {
    question: "Can I participate in the community without a subscription?",
    answer: "Yes, you can join the community on the Free tier! However, higher tiers unlock exclusive badges, VIP profile statuses, and access to private weekend sessions and roadmap discussions."
  }
];

export default function SubscriptionFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <Section style={{ zIndex: 1, position: 'relative', marginTop: '6rem' }}>
      <div className={styles.headerSection}>
        <h2 className={styles.title} style={{ fontSize: '3rem' }}>Frequently Asked Questions</h2>
        <p className={styles.subtitle}>
          Everything you need to know about your AntVerse membership.
        </p>
      </div>

      <div style={{ maxWidth: '800px', margin: '0 auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {faqs.map((faq, index) => (
          <GlassCard key={index} style={{ padding: '0', overflow: 'hidden', backdropFilter: 'blur(20px)' }}>
            <button 
              onClick={() => toggle(index)}
              style={{ 
                width: '100%', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center', 
                padding: '1.5rem 2rem',
                background: 'transparent',
                border: 'none',
                color: '#fff',
                fontSize: '1.1rem',
                fontWeight: 600,
                cursor: 'pointer',
                textAlign: 'left'
              }}
            >
              <span>{faq.question}</span>
              <motion.div
                animate={{ rotate: openIndex === index ? 180 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <ChevronDown size={20} color="rgba(255,255,255,0.5)" />
              </motion.div>
            </button>
            <AnimatePresence>
              {openIndex === index && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  <div style={{ padding: '0 2rem 1.5rem 2rem', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                    {faq.answer}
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
