'use client';
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

export default function FinalCTA() {
  const router = useRouter();
  const [hasSubscription, setHasSubscription] = useState(false);

  useEffect(() => {
    const checkSubscription = async () => {
      const supabase = createClient();
      const { data: { user } } = await supabase.auth.getUser();
      
      if (user && user.user_metadata?.veil_subscription_expiry) {
        const expiryDate = new Date(user.user_metadata.veil_subscription_expiry);
        if (expiryDate > new Date()) {
          setHasSubscription(true);
        }
      }
    };
    
    checkSubscription();
  }, []);

  const handleSubscribeVeilClick = () => {
    document.getElementById('veil-pricing')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className={styles.section} style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: '-100px' }}
        transition={{ duration: 1.5, ease: 'easeOut' }}
        style={{ textAlign: 'center', maxWidth: '800px', position: 'relative', zIndex: 10 }}
      >
        <h2 style={{ fontSize: '4rem', fontWeight: 800, marginBottom: '1.5rem', letterSpacing: '-0.04em', lineHeight: 1.1 }}>
          Privacy Meets<br/>
          <span className={styles.veilTextAccent}>Intelligence.</span>
        </h2>
        
        <p style={{ fontSize: '1.25rem', lineHeight: 1.6, color: 'rgba(255,255,255,0.7)', marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem auto' }}>
          Experience one of the most advanced desktop AI companions ever built.
        </p>

        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center' }}>
          {hasSubscription ? (
            <>
              <MagneticButton variant="primary" style={{ padding: '1.2rem 3.5rem', background: '#fff', color: '#000', fontSize: '1.1rem' }}>
                Download Veil
              </MagneticButton>
              <div onClick={() => router.push('/')}>
                <MagneticButton variant="secondary" style={{ padding: '1.2rem 3.5rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.1rem' }}>
                  Explore AntVerse
                </MagneticButton>
              </div>
            </>
          ) : (
            <>
              <div onClick={handleSubscribeVeilClick}>
                <MagneticButton variant="primary" style={{ padding: '1.2rem 3.5rem', background: '#fff', color: '#000', fontSize: '1.1rem' }}>
                  Subscribe to Veil
                </MagneticButton>
              </div>
              <div onClick={() => router.push('/')}>
                <MagneticButton variant="secondary" style={{ padding: '1.2rem 3.5rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.1rem' }}>
                  Explore AntVerse
                </MagneticButton>
              </div>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}
