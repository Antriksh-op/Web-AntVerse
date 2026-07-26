'use client';

import React, { useState } from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './account.module.css';
import { login, signup } from './actions';
import { useSearchParams } from 'next/navigation';
import { Eye, EyeOff } from 'lucide-react';
import { createClient } from '@/utils/supabase/client';

function AuthForm() {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const searchParams = useSearchParams();
  const error = searchParams.get('error');
  const message = searchParams.get('message');
  const supabase = createClient();

  const handleOAuthLogin = async (provider: 'google' | 'github') => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${location.origin}/auth/callback`,
      },
    });
    
    if (error) {
      console.error(error);
    }
  };

  return (
    <>
      <h1 className={styles.title}>{isLogin ? 'Access AntVerse' : 'Join AntVerse'}</h1>
      <p className={styles.subtitle}>
        {isLogin 
          ? 'Sign in to manage your licenses, download products, and access beta releases.'
          : 'Create an account to join the ecosystem and access premium software.'}
      </p>
      
      <GlassCard className={styles.authCard}>
        {error && (
          <div style={{ backgroundColor: 'rgba(255, 0, 0, 0.1)', border: '1px solid rgba(255, 0, 0, 0.3)', color: '#ff4d4f', padding: '10px 15px', borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {error}
          </div>
        )}
        {message && (
          <div style={{ backgroundColor: 'rgba(0, 255, 128, 0.1)', border: '1px solid rgba(0, 255, 128, 0.3)', color: '#10b981', padding: '10px 15px', borderRadius: '12px', marginBottom: '1.5rem', fontSize: '0.9rem' }}>
            {message}
          </div>
        )}

        <div className={styles.providerButtons}>
          <MagneticButton 
            variant="secondary" 
            className={styles.authButton}
            onClick={() => handleOAuthLogin('google')}
            type="button"
          >
            Continue with Google
          </MagneticButton>
          <MagneticButton 
            variant="secondary" 
            className={styles.authButton}
            onClick={() => handleOAuthLogin('github')}
            type="button"
          >
            Continue with GitHub
          </MagneticButton>
        </div>
        
        <div className={styles.divider}>
          <span>or</span>
        </div>
        
        <form className={styles.emailForm} action={isLogin ? login : signup}>
          <div className={styles.inputGroup}>
            <label htmlFor="email">Email</label>
            <input type="email" id="email" name="email" required placeholder="hello@example.com" className={styles.input} />
          </div>
          <div className={styles.inputGroup}>
            <label htmlFor="password">Password</label>
            <div style={{ position: 'relative' }}>
              <input 
                type={showPassword ? 'text' : 'password'} 
                id="password" 
                name="password" 
                required 
                placeholder="••••••••" 
                className={styles.input} 
                minLength={6} 
                style={{ width: '100%' }}
              />
              <button 
                type="button" 
                onClick={() => setShowPassword(!showPassword)}
                style={{ 
                  position: 'absolute', 
                  right: '12px', 
                  top: '50%', 
                  transform: 'translateY(-50%)',
                  color: 'var(--text-secondary)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>
          <MagneticButton variant="primary" style={{ width: '100%', marginTop: '1rem' }} type="submit">
            {isLogin ? 'Sign In' : 'Create Account'}
          </MagneticButton>
        </form>
        
        <p className={styles.footerText} style={{ marginTop: '1.5rem' }}>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <button 
            type="button" 
            onClick={() => setIsLogin(!isLogin)}
            style={{ color: 'var(--text-primary)', fontWeight: 600, textDecoration: 'underline' }}
          >
            {isLogin ? 'Sign up' : 'Sign in'}
          </button>
        </p>
      </GlassCard>
    </>
  );
}

export default function AccountPage() {
  return (
    <div className={styles.container}>
      <Section className={styles.authSection}>
        <div className={styles.authWrapper}>
          <React.Suspense fallback={<div className={styles.title}>Loading...</div>}>
            <AuthForm />
          </React.Suspense>
        </div>
      </Section>
    </div>
  );
}
