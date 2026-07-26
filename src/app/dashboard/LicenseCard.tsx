'use client';

import React, { useState } from 'react';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import { Download, Key, Copy, Check } from 'lucide-react';
import Image from 'next/image';
import styles from './dashboard.module.css';
import { motion } from 'framer-motion';

export default function LicenseCard({ license }: { license: any }) {
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const product = license.products;

  const handleCopy = () => {
    navigator.clipboard.writeText(license.license_key);
    setCopied(true);
    setRevealed(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <GlassCard className={styles.licenseCard}>
      <div className={styles.cardHeader}>
        <div className={styles.productIconWrapper}>
          <Image 
            src={`/images/logos/${product.slug}.png`} 
            alt={product.title}
            fill
            style={{ objectFit: 'contain' }}
          />
        </div>
        <div>
          <h3 className={styles.productTitle}>{product.title}</h3>
          <span className={styles.statusBadge}>Active</span>
        </div>
      </div>

      <div className={styles.keySection}>
        <span className={styles.keyLabel}>License Key</span>
        <div className={styles.keyDisplayWrapper} onClick={handleCopy}>
          <div className={`${styles.keyDisplay} ${!revealed ? styles.blurred : ''}`}>
            {license.license_key}
          </div>
          <button className={styles.copyBtn}>
            {copied ? <Check size={16} /> : <Copy size={16} />}
          </button>
        </div>
      </div>

      <div className={styles.cardFooter}>
        <MagneticButton variant="primary" style={{ width: '100%', padding: '0.8rem' }}>
          <Download size={18} style={{ marginRight: '0.5rem' }} />
          Download
        </MagneticButton>
      </div>
    </GlassCard>
  );
}
