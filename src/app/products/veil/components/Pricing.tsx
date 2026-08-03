'use client';
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import MagneticButton from '@/components/MagneticButton';
import UpiCheckoutModal from '@/components/UpiCheckoutModal';
import { Check, Download } from 'lucide-react';
import { useRouter } from 'next/navigation';

import { createClient } from '@/utils/supabase/client';

export default function Pricing() {
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const router = useRouter();

  const handlePaymentSuccess = async () => {
    const supabase = createClient();
    
    // Set expiry to exactly 30 days from now
    const expiryDate = new Date();
    expiryDate.setDate(expiryDate.getDate() + 30);
    
    // Update user metadata in Supabase
    await supabase.auth.updateUser({
      data: {
        veil_subscription_expiry: expiryDate.toISOString()
      }
    });

    // We redirect to dashboard where they can see their active Veil subscription and download it.
    setTimeout(() => {
      router.push('/dashboard');
    }, 1500);
  };

  return (
    <div id="veil-pricing" className={styles.section} style={{ padding: '8rem 2rem' }}>
      <div className={styles.headerSection}>
        <h2 style={{ fontSize: '3rem', fontWeight: 700, marginBottom: '1rem' }}>Access Veil</h2>
        <p className={styles.subtitle}>
          Veil is continuously evolving. Get instant access to the latest capabilities with a simple monthly subscription.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
        style={{ display: 'flex', justifyContent: 'center' }}
      >
        <div className={styles.glassPanel} style={{ 
          maxWidth: '450px', 
          width: '100%',
          padding: '3rem 2.5rem', 
          display: 'flex', 
          flexDirection: 'column',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle glow behind the card content */}
          <div style={{ position: 'absolute', top: 0, right: 0, width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', filter: 'blur(20px)' }} />

          <h3 style={{ fontSize: '1.5rem', fontWeight: 600, color: 'rgba(255,255,255,0.9)', marginBottom: '0.5rem' }}>1 Month Subscription</h3>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem', marginBottom: '2rem' }}>
            <span style={{ fontSize: '3.5rem', fontWeight: 800 }}>₹199</span>
            <span style={{ color: 'rgba(255,255,255,0.5)', fontSize: '1.1rem' }}>/ month</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Check size={20} color="#10b981" />
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Full access to all Veil features</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Check size={20} color="#10b981" />
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Interview Mode Included</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Check size={20} color="#10b981" />
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Free upcoming updates</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <Download size={20} color="#10b981" />
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Immediate Windows Download</span>
            </div>
          </div>

          <div onClick={() => setIsCheckoutOpen(true)}>
            <MagneticButton variant="primary" style={{ width: '100%', padding: '1.2rem', background: '#fff', color: '#000', fontSize: '1.1rem' }}>
              Subscribe Now
            </MagneticButton>
          </div>
          
          <p style={{ textAlign: 'center', color: 'rgba(255,255,255,0.4)', fontSize: '0.85rem', marginTop: '1.5rem' }}>
            No full purchase license available. Veil is subscription-only to support continuous AI intelligence updates.
          </p>
        </div>
      </motion.div>

      <UpiCheckoutModal 
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        title="Veil - 1 Month Subscription"
        price={199}
        onSuccess={handlePaymentSuccess}
      />
    </div>
  );
}
