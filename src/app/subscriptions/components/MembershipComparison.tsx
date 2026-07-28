import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { Check, Minus } from 'lucide-react';
import styles from '../subscriptions.module.css';

const categories = [
  {
    name: 'Products',
    features: [
      { name: 'Free Tier Products', values: [true, true, true, true, true] },
      { name: 'Standard Tier Products', values: [false, true, true, true, true] },
      { name: 'Pro Tier Products', values: [false, false, true, true, true] },
      { name: 'Apex Tier Products', values: [false, false, false, false, true] },
    ]
  },
  {
    name: 'Academy',
    features: [
      { name: 'Free Courses', values: [true, true, true, true, true] },
      { name: 'Basic Courses', values: [false, false, true, true, true] },
      { name: 'Professional Courses', values: [false, false, false, true, true] },
    ]
  },
  {
    name: 'Community',
    features: [
      { name: 'Community Access', values: [false, true, true, true, true] },
      { name: 'Plus Badge', values: [false, false, true, true, true] },
      { name: 'Pro Badge', values: [false, false, false, true, true] },
      { name: 'Founder Circle Badge', values: [false, false, false, false, true] },
    ]
  },
  {
    name: 'Support',
    features: [
      { name: 'Standard Email Support', values: [false, true, true, true, true] },
      { name: 'Priority Email Support', values: [false, false, true, true, true] },
      { name: 'Highest Priority Support', values: [false, false, false, false, true] },
    ]
  },
  {
    name: 'Exclusive Features',
    features: [
      { name: 'Weekend Team Sessions', values: [false, false, false, true, true] },
      { name: 'Founder Sessions', values: [false, false, false, false, true] },
      { name: 'Beta Access', values: [false, false, false, false, true] },
      { name: 'Experimental Features', values: [false, false, false, false, true] },
      { name: 'Feature Voting', values: [false, false, false, false, true] },
      { name: 'Exclusive Customizations', values: [false, false, false, false, true] },
      { name: 'Academy Exclusives', values: [false, false, false, false, true] },
      { name: 'Member Giveaways', values: [false, false, false, false, true] },
    ]
  }
];

const tiers = [
  { name: 'Free', color: 'rgba(156, 163, 175, 1)' },
  { name: 'Standard', color: 'rgba(34, 197, 94, 1)' },
  { name: 'Plus', color: 'rgba(234, 179, 8, 1)' },
  { name: 'Pro', color: 'rgba(217, 70, 239, 1)' },
  { name: 'Apex', color: 'rgba(239, 68, 68, 1)' }
];

export default function MembershipComparison() {
  return (
    <Section style={{ zIndex: 1, position: 'relative', marginTop: '6rem' }}>
      <div className={styles.headerSection}>
        <h2 className={styles.title} style={{ fontSize: '3rem' }}>Compare Memberships</h2>
        <p className={styles.subtitle}>Find the perfect tier for your journey in the AntVerse ecosystem.</p>
      </div>

      <GlassCard style={{ padding: '2rem', overflowX: 'auto', backdropFilter: 'blur(30px)' }}>
        <div style={{ minWidth: '900px' }}>
          {/* Header Row */}
          <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(5, 1fr)', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1.5rem', marginBottom: '2rem' }}>
            <div></div>
            {tiers.map((tier, i) => (
              <div key={i} style={{ textAlign: 'center' }}>
                <h3 style={{ 
                  color: tier.color, 
                  fontSize: '1.2rem', 
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '2px',
                  textShadow: `0 0 15px ${tier.color.replace('1)', '0.5)')}`
                }}>
                  {tier.name}
                </h3>
              </div>
            ))}
          </div>

          {/* Categories */}
          {categories.map((category, catIdx) => (
            <div key={catIdx} style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '2fr repeat(5, 1fr)', gap: '1rem', marginBottom: '1rem' }}>
                <h4 style={{ color: '#fff', fontSize: '1.2rem', fontWeight: 600, letterSpacing: '1px', textTransform: 'uppercase' }}>
                  {category.name}
                </h4>
                {/* Empty cells for tiers in the category row */}
                <div/><div/><div/><div/><div/>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {category.features.map((feature, featIdx) => (
                  <div key={featIdx} style={{ 
                    display: 'grid', 
                    gridTemplateColumns: '2fr repeat(5, 1fr)', 
                    gap: '1rem', 
                    padding: '1rem 0',
                    borderBottom: '1px solid rgba(255,255,255,0.05)'
                  }}>
                    <div style={{ color: 'rgba(255,255,255,0.7)', fontSize: '0.95rem' }}>
                      {feature.name}
                    </div>
                    {feature.values.map((val, valIdx) => (
                      <div key={valIdx} style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                        {val ? (
                          <Check size={20} color={tiers[valIdx].color} style={{ filter: `drop-shadow(0 0 8px ${tiers[valIdx].color.replace('1)', '0.6)')})` }} />
                        ) : (
                          <Minus size={20} color="rgba(255,255,255,0.2)" />
                        )}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </Section>
  );
}
