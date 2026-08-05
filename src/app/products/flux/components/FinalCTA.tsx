'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';
import styles from '../flux.module.css';

export default function FinalCTA() {
  const [isDownloading, setIsDownloading] = useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const res = await fetch('https://api.github.com/repos/Antriksh-op/Project-Flux-Releases/releases/latest');
      if (!res.ok) throw new Error('Failed to fetch release');
      const data = await res.json();
      const exeAsset = data.assets?.find((asset: any) => asset.name.endsWith('.exe'));
      if (exeAsset && exeAsset.browser_download_url) {
        window.location.href = exeAsset.browser_download_url;
      } else {
        alert('Download not available at the moment.');
      }
    } catch (error) {
      console.error(error);
      alert('Failed to download. Please try again later.');
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <section className={styles.section} style={{ padding: '6rem 2rem 8rem 2rem' }}>
      <motion.div
        className={styles.glassCard}
        style={{ textAlign: 'center', alignItems: 'center', padding: '4rem 2rem' }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 style={{ fontSize: '3rem', fontWeight: 800, marginBottom: '1rem', letterSpacing: '-0.02em' }}>
          Experience <span className={styles.heroAccent}>Flux</span> Today.
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.125rem', maxWidth: '500px', marginBottom: '3rem' }}>
          Upgrade your financial workflow with the most elegant currency engine ever built for Windows. Always free.
        </p>

        <button 
          onClick={handleDownload}
          disabled={isDownloading}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '12px',
            padding: '1.25rem 3rem',
            backgroundColor: '#ffffff',
            color: '#000000',
            fontWeight: 700,
            fontSize: '1.125rem',
            borderRadius: '100px',
            border: 'none',
            cursor: isDownloading ? 'not-allowed' : 'pointer',
            transition: 'all 0.3s ease',
            boxShadow: '0 0 40px rgba(139, 92, 246, 0.4)',
            opacity: isDownloading ? 0.7 : 1,
          }}
          onMouseOver={(e) => {
            if(!isDownloading) e.currentTarget.style.transform = 'scale(1.05)';
          }}
          onMouseOut={(e) => {
            if(!isDownloading) e.currentTarget.style.transform = 'scale(1)';
          }}
        >
          {isDownloading ? (
            <>Downloading...</>
          ) : (
            <>
              <Download size={20} />
              Download for Windows (Free)
            </>
          )}
        </button>
      </motion.div>
    </section>
  );
}
