'use client';

import React, { useState } from 'react';
import Section from '@/components/Section';
import GlassCard from '@/components/GlassCard';
import MagneticButton from '@/components/MagneticButton';
import styles from './product.module.css';
import { Download, ArrowLeft, Zap, Shield, Eye, Sparkles, Layout, Globe, Lock, Workflow, Cpu, Code, Key } from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { claimLicense } from '@/app/actions/licenses';
import { useRouter } from 'next/navigation';
import { getProductConfig } from '@/config/products';
import ProductOverview from './components/ProductOverview';
import ProductFeatures from './components/ProductFeatures';
import ProductGallery from './components/ProductGallery';
import ProductHighlights from './components/ProductHighlights';
import ProductSpecifications from './components/ProductSpecifications';
import ProductRequirements from './components/ProductRequirements';
import ProductChangelog from './components/ProductChangelog';
import ProductFAQ from './components/ProductFAQ';
import ProductRelated from './components/ProductRelated';
import ProductCTA from './components/ProductCTA';
import UpiCheckoutModal from '@/components/UpiCheckoutModal';

const featureIcons = [Zap, Shield, Eye, Sparkles, Layout, Globe, Lock, Workflow, Cpu, Code];

export default function ProductClientView({ product, isLoggedIn, hasLicense }: { product: any, isLoggedIn: boolean, hasLicense: boolean }) {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const config = getProductConfig(product.slug);

  let glowClass = styles.glowGeneric;
  if (product.slug === 'aether') glowClass = styles.glowAether;
  if (product.slug === 'veil') glowClass = styles.glowVeil;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, stiffness: 300, damping: 24 }
    }
  };

  const handleClaimClick = () => {
    if (!isLoggedIn) {
      router.push('/account');
      return;
    }
    setModalOpen(true);
  };

  const executeClaim = async () => {
    const result = await claimLicense(product.id);

    if (result?.error) {
      alert(result.error);
    } else {
      router.refresh();
      alert(`License Claimed: ${result.licenseKey}\nYou can now find this in your Dashboard.`);
    }
  };

  // Mock price based on tier, usually this would come from the database
  const getProductPrice = () => {
    if (product.tier === 'Standard') return 490;
    if (product.tier === 'Plus') return 990;
    if (product.tier === 'Pro') return 1990;
    if (product.tier === 'Deluxe') return 4990;
    return 1990; // fallback
  };

  return (
    <div className={styles.container}>
      <div className={`${styles.ambientGlow} ${glowClass}`} />

      <Section className={styles.hero}>
        <motion.div 
          className={styles.heroSplit}
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className={styles.heroText}>
            <motion.div variants={itemVariants} className={styles.backLink}>
              <Link href="/products">
                <ArrowLeft size={16} /> Back to Ecosystem
              </Link>
            </motion.div>
            
            <motion.div variants={itemVariants} className={styles.titleWrapper}>
              <h1 className={styles.title}>{product.title}</h1>
              {product.tier && (
                <span className={`${styles.tierBadge} ${styles[`tier${product.tier}`] || ''}`}>
                  {product.tier}
                </span>
              )}
            </motion.div>
            
            <motion.p variants={itemVariants} className={styles.tagline}>
              {product.tagline}
            </motion.p>
            
            <motion.p variants={itemVariants} className={styles.description}>
              {product.description}
            </motion.p>
            
            <motion.div variants={itemVariants} className={styles.actions}>
              {hasLicense ? (
                <MagneticButton variant="primary" style={{ padding: '1rem 2rem' }}>
                  <Download size={20} style={{ marginRight: '0.5rem' }} />
                  Download for Windows
                </MagneticButton>
              ) : (
                <div onClick={product.slug === 'aether' ? () => alert('Coming Soon...') : handleClaimClick}>
                  <MagneticButton variant="primary" style={{ padding: '1rem 2rem', cursor: 'pointer' }}>
                    {product.slug === 'aether' ? (
                      <span style={{ fontSize: '1rem' }}>Coming Soon... Aether is currently under development.</span>
                    ) : (
                      <><Key size={20} style={{ marginRight: '0.5rem' }} />Purchase License</>
                    )}
                  </MagneticButton>
                </div>
              )}
              <span className={styles.versionInfo}>
                {product.slug === 'aether' ? 'Under Development' : `Version ${product.version}`}
              </span>
            </motion.div>
          </div>

          <motion.div 
            className={styles.heroVisual}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className={styles.glassLogoContainer}>
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
                style={{ position: 'relative', width: '70%', height: '70%', pointerEvents: 'none' }}
              >
                <Image 
                  src={`/images/logos/${product.slug}.png`}
                  alt={`${product.title} Logo`}
                  fill
                  style={{ objectFit: 'contain', filter: 'drop-shadow(0 0 30px rgba(255,255,255,0.15))' }}
                  priority
                />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </Section>

      {/* Dynamic Config Sections */}
      {config && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {config.overview && <ProductOverview overview={config.overview} />}
          {config.features && <ProductFeatures features={config.features} />}
          {config.gallery && <ProductGallery images={config.gallery} />}
          {config.highlights && <ProductHighlights highlights={config.highlights} />}
          {config.specifications && <ProductSpecifications specs={config.specifications} />}
          {config.requirements && <ProductRequirements requirements={config.requirements} />}
          {config.changelog && <ProductChangelog changelog={config.changelog} />}
          {config.faq && <ProductFAQ faq={config.faq} />}
          {config.relatedProducts && <ProductRelated related={config.relatedProducts} />}
          
          {config.cta && (
            <ProductCTA 
              cta={config.cta} 
              tier={product.tier || 'Standard'} 
              priceNum={getProductPrice()} 
            />
          )}
        </div>
      )}

      {/* Fallback for products without a config (e.g. old Supabase data) */}
      {!config && product.features && (
        <Section className={styles.features}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
          >
            Key Features
          </motion.h2>

          <div className={styles.bentoGrid}>
            {product.features?.map((feature: string, i: number) => {
              const Icon = featureIcons[i % featureIcons.length];
              const isWide = i === 0 || i === 3;
              const isTall = i === 1;

              return (
                <motion.div
                  key={i}
                  className={`${isWide ? styles.bentoWide : ''} ${isTall ? styles.bentoTall : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  style={{ height: '100%' }}
                >
                  <GlassCard hoverEffect={true} className={styles.bentoCard}>
                    <div className={styles.featureIcon}>
                      <Icon size={32} strokeWidth={1.5} />
                    </div>
                    <div className={styles.featureContent}>
                      <h3 className={styles.featureTitle}>{feature}</h3>
                      <p style={{ color: 'var(--text-secondary)', fontSize: '1rem', lineHeight: 1.6 }}>
                        Experience the pinnacle of software engineering, designed meticulously to provide seamless integration and flawless execution.
                      </p>
                    </div>
                  </GlassCard>
                </motion.div>
              );
            })}
          </div>
        </Section>
      )}
      
      {modalOpen && (
        <UpiCheckoutModal 
          isOpen={modalOpen} 
          onClose={() => setModalOpen(false)} 
          title={`${product.title} License`}
          price={getProductPrice()}
          onSuccess={executeClaim}
        />
      )}
    </div>
  );
}
