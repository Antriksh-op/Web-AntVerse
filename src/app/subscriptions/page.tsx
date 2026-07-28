'use client';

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

// Phase 3 Components
import MembershipComparison from './components/MembershipComparison';
import GrowingEcosystem from './components/GrowingEcosystem';
import SubscriptionFAQ from './components/SubscriptionFAQ';
import CommunityPreview from './components/CommunityPreview';
import FinalCTA from './components/FinalCTA';

const plans = [
  {
    name: 'Free',
    price: '\u20B90',
    priceNum: 0,
    period: '/month',
    description: 'Explore the AntVerse ecosystem.',
    features: ['Access to Free Tier Products', 'Access to Free Academy Courses', 'Basic Platform Access'],
    color: 'rgba(156, 163, 175, 1)', // Gray/Silver
    label: 'Get Started',
    scale: 0.95
  },
  {
    name: 'Standard',
    price: '\u20B949',
    priceNum: 49,
    period: '/month',
    description: 'Your first step into the AntVerse ecosystem.',
    features: ['Access to all Standard Tier Products', 'Product Updates', 'Community Access', 'Standard Email Support'],
    color: 'rgba(34, 197, 94, 1)', // Green
    label: 'Subscribe',
    scale: 0.98
  },
  {
    name: 'Plus',
    price: '\u20B9199',
    priceNum: 199,
    period: '/month',
    description: 'Unlock more products, learn new skills, and enjoy exclusive member benefits.',
    features: ['Everything in Standard', 'Access to all Pro Tier Products', 'Priority Email Support', 'Access to Basic Academy Courses', 'Community Plus Badge', 'VIP Profile Status'],
    color: 'rgba(234, 179, 8, 1)', // Yellow
    label: 'Upgrade',
    scale: 1.0
  },
  {
    name: 'Pro',
    price: '\u20B9499',
    priceNum: 499,
    period: '/month',
    description: 'Experience the complete AntVerse ecosystem with every product, every course, and exclusive access.',
    features: ['Everything in Standard & Plus', 'Access to All Tier Products', 'Access to all Professional Academy Courses (including DinoX)', 'Exclusive invitations to live weekend sessions with the AntVerse team', 'Community Pro Badge', 'VVIP Profile Status'],
    color: 'rgba(217, 70, 239, 1)', // Fuchsia
    badge: 'Most Popular',
    label: 'Go Pro',
    scale: 1.05
  },
  {
    name: 'Apex',
    price: '\u20B9999',
    priceNum: 999,
    period: '/month',
    description: 'The ultimate AntVerse membership, designed for those who want exclusive access and premium privileges.',
    features: ['Everything in Pro', 'Founder Circle Community Badge', 'Legend Profile Status', 'Exclusive monthly live sessions with the founders', 'Vote on upcoming features & products', 'Early access to beta and experimental features', 'Highest priority email and customer support', 'Exclusive customization options', 'Special surprises & giveaways'],
    color: 'rgba(239, 68, 68, 1)', // Red
    badge: 'Ultimate Membership',
    label: 'Become Apex',
    scale: 1.1
  }
];

export default function SubscriptionsPage() {
  const handleMouseEnter = (color: string) => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('tierHover', { detail: { color } }));
    }
  };

  const handleMouseLeave = () => {
    if (typeof window !== 'undefined') {
      window.dispatchEvent(new CustomEvent('tierHover', { detail: null }));
    }
  };

  return (
    <div style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      <NetworkBackground />
      
      {/* Ecosystem Introduction (Phase 1) */}
      <SubscriptionHero />
      <EcosystemTimeline />
      <TwoWaysToJoin />
      <WhyAntVerse />
      
      <PricingTransition />

      {/* Pricing Section (Phase 2) */}
      <Section className={styles.pricingSection} id="pricing-plans" style={{ zIndex: 1, position: 'relative' }}>
        <div className={styles.grid}>
          {plans.map((plan) => (
            <div 
              key={plan.name}
              onMouseEnter={() => handleMouseEnter(plan.color)}
              onMouseLeave={handleMouseLeave}
              style={{ transform: `scale(${plan.scale})`, transformOrigin: 'center' }}
            >
              <GlassCard 
                className={styles.pricingCard}
                style={{
                  borderColor: plan.color.replace('1)', '0.3)'),
                  boxShadow: `0 0 40px -10px ${plan.color.replace('1)', '0.15)')}`
                }}
              >
                {plan.badge && (
                  <div className={styles.badge} style={{ background: plan.color, color: '#fff' }}>
                    {plan.badge}
                  </div>
                )}
                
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
                    {plan.features.map((feature, i) => {
                      const isHighlight = feature.includes('All Tier Products') || feature.includes('Professional Academy') || feature.includes('Founder Circle') || feature.includes('live sessions') || feature.includes('Experimental');
                      return (
                        <div key={i} className={styles.featureItem} style={{ fontWeight: isHighlight ? 600 : 400, color: isHighlight ? '#fff' : 'rgba(255,255,255,0.85)' }}>
                          <Check size={18} className={styles.checkIcon} style={{ color: plan.color }} />
                          <span>{feature}</span>
                        </div>
                      )
                    })}
                  </div>

                  <div className={styles.cardFooter}>
                    <SubscribeButton tier={plan.name} priceNum={plan.priceNum} label={plan.label} />
                  </div>
                </div>
              </GlassCard>
            </div>
          ))}
        </div>
      </Section>

      {/* Phase 3 Components */}
      <MembershipComparison />
      <GrowingEcosystem />
      <SubscriptionFAQ />
      <CommunityPreview />
      <FinalCTA />
    </div>
  );
}
