'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Download, Search, Command, Cpu, Sparkles, Mail, CheckCircle2 } from 'lucide-react';
import styles from './zyrax.module.css';

export default function ZyraxPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2 }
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

  return (
    <div className={styles.container}>
      <div className={styles.ambientGlow} />

      {/* Hero Section */}
      <section className={styles.hero}>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className={styles.heroContent}
        >
          <motion.div variants={itemVariants} className={styles.logoWrapper}>
            <Image 
              src="/images/logos/zyrax.png"
              alt="Zyrax Logo"
              fill
              draggable={false}
              style={{ objectFit: 'contain', pointerEvents: 'none' }}
              priority
            />
          </motion.div>
          
          <motion.h1 variants={itemVariants} className={styles.title}>
            Zyrax
          </motion.h1>
          
          <motion.p variants={itemVariants} className={styles.tagline}>
            The lightning-fast, ultra-sleek desktop productivity tool and floating launcher. Summon instantly, search anywhere, and command your system.
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.heroActions}>
            <Link 
              href="https://github.com/Antriksh-op/Project-Zyrax-Releases/releases/download/v1.0.0/Zyrax.Setup.exe" 
              className={styles.downloadButton}
            >
              <Download size={20} />
              Download for Windows
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Core Features */}
      <section className={styles.section}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Unleash Your Productivity
        </motion.h2>
        
        <div className={styles.grid}>
          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <Search size={24} />
            </div>
            <h3 className={styles.cardTitle}>Global Search & Shortcuts</h3>
            <p className={styles.cardDesc}>
              Summon Zyrax instantly from anywhere. Search the web, run commands, or use custom shortcuts like <code style={{background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px'}}>/yt</code> for YouTube.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <Sparkles size={24} />
            </div>
            <h3 className={styles.cardTitle}>Gemini AI Integration</h3>
            <p className={styles.cardDesc}>
              Type <code style={{background: 'rgba(255,255,255,0.1)', padding: '2px 6px', borderRadius: '4px'}}>/ai</code> followed by your prompt to chat directly with Google Gemini without ever opening a browser. Securely plug in your own API key.
            </p>
          </div>

          <div className={styles.card}>
            <div className={styles.iconWrapper}>
              <Command size={24} />
            </div>
            <h3 className={styles.cardTitle}>System Controls</h3>
            <p className={styles.cardDesc}>
              Configure the app to start quietly in the background with Windows and manage system shortcuts with ease.
            </p>
          </div>
        </div>
      </section>

      {/* UI Showcase Placeholders */}
      <section className={styles.section}>
        <motion.h2 
          className={styles.sectionTitle}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Beautifully Crafted
        </motion.h2>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '4rem' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>The Floating Interface</h3>
            <img src="/images/products/zyrax/1.png" alt="Zyrax Search Bar" draggable={false} style={{ width: '100%', maxWidth: '800px', margin: '0 auto', height: 'auto', display: 'block', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', pointerEvents: 'none', userSelect: 'none' }} />
          </div>
          
          <div>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>Settings & Configuration</h3>
            <img src="/images/products/zyrax/2.png" alt="Zyrax Settings" draggable={false} style={{ width: '100%', maxWidth: '800px', margin: '0 auto', height: 'auto', display: 'block', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', pointerEvents: 'none', userSelect: 'none' }} />
          </div>
        </div>
      </section>

      {/* Pricing & License Flow */}
      <section className={styles.section}>
        <div className={styles.pricingSection}>
          <motion.h2 
            className={styles.sectionTitle}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ marginBottom: '1rem' }}
          >
            Lifetime License
          </motion.h2>
          
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.2rem' }}>
            One payment. Yours forever. All future updates included.
          </p>
          
          <div className={styles.price}>
            <span className={styles.currency}>₹</span>
            299
          </div>

          <div className={styles.paymentFlow}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '1rem' }}>
              How to Unlock Your License
            </h3>
            
            <div className={styles.step}>
              <div className={styles.stepNumber}>1</div>
              <div className={styles.stepText}>
                <strong>Create an Account:</strong> Download and open Zyrax. Create an account via the built-in authentication system.
              </div>
            </div>
            
            <div className={styles.step}>
              <div className={styles.stepNumber}>2</div>
              <div className={styles.stepText}>
                <strong>Open Email Draft:</strong> At the "License Required" screen, click the "Open Email Draft" button. This will pre-fill an email to the AntVerse team.
              </div>
            </div>
            
            <div className={styles.step}>
              <div className={styles.stepNumber}>3</div>
              <div className={styles.stepText}>
                <strong>Complete Payment:</strong> Make the UPI/QR payment as instructed and send the email with your payment confirmation.
              </div>
            </div>
            
            <div className={styles.step}>
              <div className={styles.stepNumber}><CheckCircle2 size={20} /></div>
              <div className={styles.stepText}>
                <strong>Instant Access:</strong> We manually unlock your license in our database, instantly granting you full access to all features.
              </div>
            </div>
          </div>

          <div style={{ marginTop: '3rem' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'rgba(255,255,255,0.9)' }}>Payment Screen</h3>
            <img src="/images/products/zyrax/3.png" alt="Zyrax Payment" draggable={false} style={{ width: '100%', maxWidth: '400px', margin: '0 auto', height: 'auto', display: 'block', borderRadius: '16px', border: '1px solid rgba(255, 255, 255, 0.1)', pointerEvents: 'none', userSelect: 'none' }} />
          </div>
        </div>
      </section>
    </div>
  );
}
