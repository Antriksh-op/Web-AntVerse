'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import { Network, Blocks, GraduationCap, Users, Zap } from 'lucide-react';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';

export default function EcosystemTieIn() {
  const router = useRouter();

  return (
    <div className={styles.section} style={{ padding: '8rem 2rem' }}>
      <motion.div
        initial={{ opacity: 0, filter: 'blur(10px)' }}
        whileInView={{ opacity: 1, filter: 'blur(0px)' }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 1 }}
        className={styles.glassPanel}
        style={{ padding: '4rem', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', position: 'relative', overflow: 'hidden' }}
      >
        <div style={{ position: 'absolute', top: '-50%', left: '-50%', width: '200%', height: '200%', background: 'radial-gradient(circle at center, rgba(16, 185, 129, 0.05) 0%, transparent 60%)', zIndex: 0 }} />
        
        <div style={{ position: 'relative', zIndex: 1, maxWidth: '800px' }}>
          <Network size={48} color="#10b981" style={{ marginBottom: '2rem' }} />
          <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1.5rem' }}>An AntVerse Apex Product</h2>
          <p style={{ fontSize: '1.2rem', lineHeight: 1.7, color: 'rgba(255,255,255,0.7)', marginBottom: '3rem' }}>
            Veil isn't just an isolated application. It is an official Apex Tier product deeply integrated within the AntVerse ecosystem, sharing the same unified account, security infrastructure, and vision for the future.
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', justifyContent: 'center', marginBottom: '3rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
              <Blocks size={20} color="#06b6d4" />
              <span>Unified Account</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
              <Zap size={20} color="#06b6d4" />
              <span>Shared Subscriptions</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
              <GraduationCap size={20} color="#06b6d4" />
              <span>Academy Access</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', color: 'rgba(255,255,255,0.8)' }}>
              <Users size={20} color="#06b6d4" />
              <span>Private Community</span>
            </div>
          </div>

          <div onClick={() => router.push('/subscriptions')}>
            <MagneticButton variant="secondary" style={{ padding: '1rem 2.5rem', background: 'rgba(255,255,255,0.05)', color: '#fff', borderColor: 'rgba(255,255,255,0.1)' }}>
              Explore AntVerse Memberships
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
