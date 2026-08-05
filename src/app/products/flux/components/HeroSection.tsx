'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Download, Zap } from 'lucide-react';
import styles from '../flux.module.css';

export default function HeroSection() {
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
    <section className={styles.section} style={{ minHeight: '90vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center' }}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', padding: '8px 16px', background: 'rgba(255,255,255,0.05)', borderRadius: '100px', border: '1px solid rgba(255,255,255,0.1)', marginBottom: '2rem' }}>
          <Zap size={16} color="#06b6d4" />
          <span style={{ fontSize: '0.875rem', fontWeight: 500, letterSpacing: '0.05em' }}>FREE TIER PRODUCT BY ANTVERSE</span>
        </div>
        
        <h1 className={styles.heroTitle}>
          Global Currency.<br />
          <span className={styles.heroAccent}>Instant Clarity.</span>
        </h1>
        
        <p className={styles.heroSubtitle} style={{ margin: '0 auto 3rem auto' }}>
          Flux is the ultimate desktop currency conversion and market analysis engine. Bridge the gap between global fiat and crypto, wrapped in an obsessively polished interface.
        </p>

        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
          <button 
            onClick={handleDownload}
            disabled={isDownloading}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '1rem 2rem',
              backgroundColor: '#ffffff',
              color: '#000000',
              fontWeight: 600,
              fontSize: '1.125rem',
              borderRadius: '100px',
              border: 'none',
              cursor: isDownloading ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: '0 0 40px rgba(255,255,255,0.2)',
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
          
          <button 
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '12px',
              padding: '1rem 2rem',
              backgroundColor: 'rgba(255,255,255,0.05)',
              color: '#ffffff',
              fontWeight: 600,
              fontSize: '1.125rem',
              borderRadius: '100px',
              border: '1px solid rgba(255,255,255,0.1)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)';
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)';
            }}
            onClick={() => {
              document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Explore Features
            <ArrowRight size={20} />
          </button>
        </div>
      </motion.div>
    </section>
  );
}
