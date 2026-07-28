import React from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import styles from './subscriptions.module.css';
import { Check } from 'lucide-react';
import SubscribeButton from './SubscribeButton';

// Phase 1 Components
import NetworkBackground from './components/NetworkBackground';
import SubscriptionHero from './components/SubscriptionHero';
import EcosystemTimeline from './components/EcosystemTimeline';
import TwoWaysToJoin from './components/TwoWaysToJoin';
import WhyAntVerse from './components/WhyAntVerse';
import PricingTransition from './components/PricingTransition';

const plans = [
  {
    name: 'Standard',
    price: '$9',
    priceNum: 750,
    period: '/mo',
    description: 'Essential tools for getting started.',
    features: ['Access to Standard products', 'Basic support', 'Community access'],
    color: 'rgba(34, 197, 94, 1)' // Green
  },
  {
    name: 'Plus',
    price: '$19',
    priceNum: 1590,
    period: '/mo',
    description: 'Advanced capabilities for professionals.',
    features: ['Access to Standard & Plus products', 'Priority support', 'Early access features', 'Extended limits'],
    color: 'rgba(234, 179, 8, 1)' // Yellow
  },
  {
    name: 'Pro',
    price: '$39',
    priceNum: 3290,
    period: '/mo',
    description: 'The ultimate ecosystem for power users.',
    features: ['Access to all products up to Pro', '24/7 Dedicated support', 'Beta testing group', 'Unlimited cloud sync', 'API access'],
    color: 'rgba(217, 70, 239, 1)' // Pink/Purple (Fuchsia)
  },
  {
    name: 'Deluxe',
    price: '$99',
    priceNum: 8290,
    period: '/mo',
    description: 'Unrestricted access to everything.',
    features: ['Access to ALL products including Apex', 'White-glove onboarding', 'Custom feature requests', 'Enterprise SLA', 'Dedicated account manager'],
    color: 'rgba(239, 68, 68, 1)' // Red
  }
];

export default function SubscriptionsPage() {
  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      <NetworkBackground />
      
      {/* Ecosystem Introduction (Phase 1) */}
      <SubscriptionHero />
      <EcosystemTimeline />
      <TwoWaysToJoin />
      <WhyAntVerse />
      
      <PricingTransition />

      {/* Pricing Section (Phase 2 untouched) */}
      <Section className={styles.pricingSection} id="pricing-plans" style={{ zIndex: 1, position: 'relative' }}>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <GlassCard 
              key={plan.name} 
              className={styles.pricingCard}
              style={{
                borderColor: plan.color.replace('1)', '0.3)'),
                boxShadow: `0 0 40px -10px ${plan.color.replace('1)', '0.15)')}`
              }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
                <div className={styles.planHeader}>
                  <h3 className={styles.planName} style={{ color: plan.color, textShadow: `0 0 20px ${plan.color.replace('1)', '0.4)')}` }}>
                    {plan.name}
                  </h3>
                  <div className={styles.priceContainer}>
                    <span className={styles.price}>{plan.price}</span>
                    <span className={styles.period}>{plan.period}</span>
                  </div>
                  <p className={styles.planDesc}>{plan.description}</p>
                </div>

                <div className={styles.featuresList}>
                  {plan.features.map((feature, i) => (
                    <div key={i} className={styles.featureItem}>
                      <Check size={18} className={styles.checkIcon} style={{ color: plan.color }} />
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
