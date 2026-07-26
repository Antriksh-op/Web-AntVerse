'use client';

import React, { useState, useEffect } from 'react';
import Section from '@/components/Section';
import MagneticButton from '@/components/MagneticButton';
import styles from '@/app/page.module.css';
import { createClient } from '@/utils/supabase/client';
import Link from 'next/link';

export default function CtaSection() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getSession().then(({ data: { session } }) => {
      setIsLoggedIn(!!session);
    });
  }, []);

  return (
    <Section id="cta" className={styles.ctaSection}>
      <div className={styles.ctaContent}>
        <h2 className={styles.sectionTitle}>
          {isLoggedIn ? 'Welcome back to the AntVerse.' : 'Ready to Evolve?'}
        </h2>
        <p className={styles.sectionSubtitle}>
          {isLoggedIn 
            ? 'Access your products and manage your licenses.' 
            : 'Join the AntVerse ecosystem and access premium software.'}
        </p>
        <Link href={isLoggedIn ? "/dashboard" : "/account"}>
          <MagneticButton variant="primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>
            {isLoggedIn ? 'Go to Dashboard' : 'Create an Account'}
          </MagneticButton>
        </Link>
      </div>
    </Section>
  );
}
