import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './subscriptions.module.css';
import { Check } from 'lucide-react';
import SubscribeButton from './SubscribeButton';

const plans = [
  {
    name: 'Standard',
    price: '$9',
    priceNum: 750,
    period: '/mo',
    description: 'Essential tools for getting started.',
    features: ['Access to Standard products', 'Basic support', 'Community access']
  },
  {
    name: 'Plus',
    price: '$19',
    priceNum: 1590,
    period: '/mo',
    description: 'Advanced capabilities for professionals.',
    features: ['Access to Standard & Plus products', 'Priority support', 'Early access features', 'Extended limits']
  },
  {
    name: 'Pro',
    price: '$39',
    priceNum: 3290,
    period: '/mo',
    description: 'The ultimate ecosystem for power users.',
    features: ['Access to all products up to Pro', '24/7 Dedicated support', 'Beta testing group', 'Unlimited cloud sync', 'API access']
  },
  {
    name: 'Deluxe',
    price: '$99',
    priceNum: 8290,
    period: '/mo',
    description: 'Unrestricted access to everything.',
    features: ['Access to ALL products including Apex', 'White-glove onboarding', 'Custom feature requests', 'Enterprise SLA', 'Dedicated account manager']
  }
];

export default function SubscriptionsPage() {
  return (
    <div className={styles.container}>
      <Section className={styles.headerSection}>
        <h1 className={styles.title}>Unlock the Ecosystem</h1>
        <p className={styles.subtitle}>
          Subscribe to AntVerse to get unrestricted access to a growing suite of premium software.
        </p>
      </Section>

      <Section className={styles.pricingSection}>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <GlassCard key={plan.name} className={styles.pricingCard}>
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className={styles.planHeader}>
                  <h3 className={styles.planName}>{plan.name}</h3>
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>{plan.price}</span>
                    <span className={styles.period}>{plan.period}</span>
                  </div>
                  <p className={styles.planDesc}>{plan.description}</p>
                </div>

                <div className={styles.featuresList}>
                  {plan.features.map((feature, i) => (
                    <div key={i} className={styles.featureItem}>
                      <Check size={18} className={styles.checkIcon} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className={styles.cardFooter}>
                  <SubscribeButton tier={plan.name} priceNum={plan.priceNum} />
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </Section>
    </div>
  );
}
