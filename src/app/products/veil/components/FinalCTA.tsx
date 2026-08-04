'use client';
import React from 'react';
import { motion } from 'framer-motion';
import styles from '../veil.module.css';
import MagneticButton from '@/components/MagneticButton';
import { useRouter } from 'next/navigation';

export default function FinalCTA() {
  const router = useRouter();

  const [isDownloading, setIsDownloading] = React.useState(false);

  const handleDownload = async () => {
    try {
      setIsDownloading(true);
      const res = await fetch('https://api.github.com/repos/Antriksh-op/Prject-Veil/releases/latest');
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
          <div onClick={handleDownload} style={{ cursor: isDownloading ? 'wait' : 'pointer', opacity: isDownloading ? 0.7 : 1 }}>
            <MagneticButton variant="primary" style={{ padding: '1.2rem 3.5rem', background: '#fff', color: '#000', fontSize: '1.1rem' }}>
              {isDownloading ? 'Downloading...' : 'Download for Windows'}
            </MagneticButton>
          </div>
          <div onClick={() => router.push('/')}>
            <MagneticButton variant="secondary" style={{ padding: '1.2rem 3.5rem', borderColor: 'rgba(255,255,255,0.2)', color: '#fff', fontSize: '1.1rem' }}>
              Explore AntVerse
            </MagneticButton>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
