import React from 'react';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { signOut } from '../account/actions';
import MagneticButton from '@/components/MagneticButton';
import styles from './dashboard.module.css';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/account');
  }

  return (
    <div className={styles.container}>
      <Section className={styles.dashboardSection}>
        <div className={styles.header}>
          <div>
            <h1 className={styles.title}>Welcome back.</h1>
            <p className={styles.subtitle}>{user.email}</p>
          </div>
          <form action={signOut}>
            <MagneticButton variant="secondary">
              Sign Out
            </MagneticButton>
          </form>
        </div>

        <div className={styles.grid}>
          <GlassCard className={styles.card}>
            <h2>Active Licenses</h2>
            <p className={styles.emptyState}>No active licenses found.</p>
          </GlassCard>

          <GlassCard className={styles.card}>
            <h2>Beta Access</h2>
            <p className={styles.emptyState}>You are not enrolled in any beta programs.</p>
          </GlassCard>
        </div>
      </Section>
    </div>
  );
}
