import React from 'react';
import { createClient } from '@/utils/supabase/server';
import { redirect } from 'next/navigation';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import { signOut } from '../account/actions';
import MagneticButton from '@/components/MagneticButton';
import styles from './dashboard.module.css';
import LicenseCard from './LicenseCard';
import Link from 'next/link';

export default async function DashboardPage() {
  const supabase = await createClient();

  const { data: { user }, error } = await supabase.auth.getUser();

  if (error || !user) {
    redirect('/account');
  }

  // Fetch licenses and join with products
  const { data: licenses } = await supabase
    .from('user_licenses')
    .select(`
      *,
      products (*)
    `)
    .eq('user_id', user.id);

  // Fetch active subscription
  const { data: subscription } = await supabase
    .from('user_subscriptions')
    .select('*')
    .eq('user_id', user.id)
    .single();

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

        {subscription && (
          <div className={styles.subscriptionSection}>
            <h2 className={styles.sectionTitle}>Active Plan</h2>
            <GlassCard className={styles.activeSubCard}>
              <div className={styles.subContent}>
                <h3>{subscription.tier} Subscription</h3>
                <p>You have full access to the ecosystem tier.</p>
              </div>
              <span className={styles.statusBadge}>Active</span>
            </GlassCard>
          </div>
        )}

        <h2 className={styles.sectionTitle}>Individual Licenses</h2>
        
        {licenses && licenses.length > 0 ? (
          <div className={styles.licenseGrid}>
             {licenses.map(license => (
               <LicenseCard key={license.id} license={license} />
             ))}
          </div>
        ) : (
          <GlassCard className={styles.emptyStateCard}>
            <div className={styles.emptyContent}>
              <h3 className={styles.emptyTitle}>No individual licenses</h3>
              <p className={styles.emptyDesc}>You haven't claimed any standalone software licenses yet.</p>
              <Link href="/products" className={styles.exploreLink}>
                Explore Ecosystem
              </Link>
            </div>
          </GlassCard>
        )}
      </Section>
    </div>
  );
}
