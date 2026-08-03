'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import MagneticButton from '@/components/MagneticButton';
import { Shield } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { createClient } from '@/utils/supabase/client';

export default function HeroSection() {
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
    <div className={styles.section} style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingTop: '150px' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        
        {/* Left Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}
        >
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(16, 185, 129, 0.1)', padding: '0.5rem 1rem', borderRadius: '50px', width: 'fit-content', border: '1px solid rgba(16, 185, 129, 0.2)' }}>
            <Shield size={16} color="#10b981" />
            <span style={{ color: '#10b981', fontSize: '0.9rem', fontWeight: 600, letterSpacing: '1px' }}>PRO TIER COMPANION</span>
          </div>

          <h1 className={styles.title}>
            Invisible AI.<br/>
            Visible Productivity.
          </h1>
          
          <p className={styles.subtitle} style={{ margin: 0, maxWidth: '500px', marginLeft: 0 }}>
            Meet Veil. An AI-powered desktop companion built for professionals who value privacy, intelligence, and uninterrupted productivity.
          </p>
          
          <div style={{ display: 'flex', gap: '1.5rem', marginTop: '1rem' }}>
            {hasSubscription ? (
              <>
                <MagneticButton variant="primary" style={{ padding: '1.2rem 3rem', background: '#fff', color: '#000' }}>
                  Download for Windows
                </MagneticButton>
                <div onClick={() => router.push('/')}>
                  <MagneticButton variant="secondary" style={{ padding: '1.2rem 3rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                    Explore AntVerse
                  </MagneticButton>
                </div>
              </>
            ) : (
              <>
                <div onClick={handleSubscribeVeilClick}>
                  <MagneticButton variant="primary" style={{ padding: '1.2rem 3rem', background: '#fff', color: '#000' }}>
                    Subscribe to Veil
                  </MagneticButton>
                </div>
                <div onClick={() => router.push('/subscriptions')}>
                  <MagneticButton variant="secondary" style={{ padding: '1.2rem 3rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff' }}>
                    Subscribe to AntVerse Ecosystem
                  </MagneticButton>
                </div>
              </>
            )}
          </div>
        </motion.div>

        {/* Right Content - Stealth Reveal Animation */}
        <motion.div
          initial={{ opacity: 0, filter: 'blur(20px)' }}
          animate={{ opacity: [0, 1, 0.2], filter: ['blur(20px)', 'blur(0px)', 'blur(8px)'] }}
          transition={{ duration: 4, times: [0, 0.4, 1], ease: 'easeInOut', delay: 0.5 }}
          style={{ position: 'relative', height: '500px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}
        >
          {/* Glass Mockup of Veil */}
          <div className={styles.glassPanel} style={{ width: '100%', height: '80%', padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', position: 'relative', zIndex: 2 }}>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', background: 'rgba(255,255,255,0.2)' }} />
            </div>
            <div style={{ flex: 1, border: '1px solid rgba(6, 182, 212, 0.1)', borderRadius: '12px', display: 'flex', justifyContent: 'center', alignItems: 'center', background: 'rgba(0,0,0,0.2)' }}>
               <span style={{ color: 'rgba(6, 182, 212, 0.3)', fontFamily: 'monospace', letterSpacing: '4px' }}>VEIL_INITIALIZED</span>
            </div>
            <div style={{ height: '40px', background: 'rgba(255,255,255,0.02)', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.05)' }} />
          </div>

          {/* Floating Accents */}
          <motion.div 
            animate={{ y: [-15, 15, -15], rotate: [0, 10, 0] }} 
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            style={{ position: 'absolute', top: '5%', right: '-5%', width: '150px', height: '150px', background: 'radial-gradient(circle, rgba(16,185,129,0.15) 0%, rgba(0,0,0,0) 70%)', zIndex: 1 }}
          />
          <motion.div 
            animate={{ y: [15, -15, 15], rotate: [0, -10, 0] }} 
            transition={{ repeat: Infinity, duration: 7, ease: 'easeInOut' }}
            style={{ position: 'absolute', bottom: '10%', left: '-5%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(6,182,212,0.1) 0%, rgba(0,0,0,0) 70%)', zIndex: 1 }}
          />
        </motion.div>

      </div>
    </div>
  );
}
