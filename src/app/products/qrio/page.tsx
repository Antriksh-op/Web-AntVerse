'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  Download, 
  QrCode, 
  Palette, 
  Layers, 
  Camera, 
  Share2, 
  ShieldCheck, 
  Sparkles, 
  Monitor, 
  CheckCircle,
  ExternalLink,
  Laptop
} from 'lucide-react';
import styles from './qrio.module.css';

function GithubIcon({ size = 20 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
    </svg>
  );
}

export default function QrioPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: 'spring' as const, stiffness: 300, damping: 25 }
    }
  };

  const features = [
    {
      icon: QrCode,
      title: '7 Versatile Data Formats',
      desc: 'Generate strictly compliant QR codes across every daily workflow with built-in input validators and rich payload formatting.',
      pills: ['Website URLs', 'Plain Text', 'Wi-Fi Networks', 'Digital vCard 3.0', 'Email Drafts', 'SMS & WhatsApp', 'Geo Coordinates']
    },
    {
      icon: Palette,
      title: 'Advanced Customization Studio',
      desc: 'Deep artistic control without sacrificing scan reliability. Linear & radial gradients, independent eye colors, and curated color palettes.',
      pills: ['6 Dot Patterns', '3 Corner Eye Shapes', 'Linear/Radial Gradients', 'Curated Palettes', 'High Error Correction']
    },
    {
      icon: Layers,
      title: 'Marketing Frames & "Scan Me" Templates',
      desc: 'Eye-catching ready-to-print marketing frames engineered to maximize conversion rates and viewer engagement.',
      pills: ['Top Banner ("SCAN ME")', 'Bottom Caption Bar', 'Floating Badge', 'Clean Border Box', 'Customizable Typography']
    },
    {
      icon: Camera,
      title: 'Local QR Scanner & Inspector',
      desc: 'Fulfilling "Scan the world. Create your code" — decode any physical or digital QR code with zero server transmission.',
      pills: ['Image Drop (PNG/JPG/WebP)', 'Live Laptop Webcam Scanner', 'One-Click Copy Link', 'Edit as New QR']
    },
    {
      icon: Share2,
      title: 'Desktop Clipboard & Multi-Format Export',
      desc: 'Purpose-built for creator & print workflows with frictionless copy-paste and razor-sharp high-resolution rendering.',
      pills: ['Direct Clipboard Copy', 'Vector SVG (Infinite Scale)', 'Ultra-HD PNG (up to 2048px)', 'Print Ready']
    },
    {
      icon: ShieldCheck,
      title: '100% Offline & Privacy-First',
      desc: 'No telemetry, no analytics, no external network requests. Your data never leaves your device memory.',
      pills: ['Zero Server Uploads', 'Wi-Fi Password Exclusion', 'Local History Management', 'One-Click Data Wipe']
    }
  ];

  const themes = [
    {
      name: 'Obsidian Gold',
      palette: 'OLED Deep Black & Pure Gold',
      bg: 'linear-gradient(135deg, #09090b 0%, #18181b 100%)',
      accent: '#fbbf24',
      border: '1px solid rgba(251, 191, 36, 0.4)'
    },
    {
      name: 'AntVerse Blue',
      palette: 'Electric Blue & Ice Cyan',
      bg: 'linear-gradient(135deg, #0284c7 0%, #0369a1 100%)',
      accent: '#38bdf8',
      border: '1px solid rgba(56, 189, 248, 0.4)'
    },
    {
      name: 'Cyber Neon',
      palette: 'Vivid Violet & Cyan Glow',
      bg: 'linear-gradient(135deg, #7c3aed 0%, #06b6d4 100%)',
      accent: '#a855f7',
      border: '1px solid rgba(168, 85, 247, 0.4)'
    },
    {
      name: 'Emerald Oasis',
      palette: 'Lush Botanical Greens',
      bg: 'linear-gradient(135deg, #059669 0%, #064e3b 100%)',
      accent: '#34d399',
      border: '1px solid rgba(52, 211, 153, 0.4)'
    },
    {
      name: 'Crimson Velvet',
      palette: 'Deep Ruby Red & Rose',
      bg: 'linear-gradient(135deg, #be123c 0%, #881337 100%)',
      accent: '#fb7185',
      border: '1px solid rgba(251, 113, 133, 0.4)'
    }
  ];

  const tierSpecs = [
    { feature: 'Price', value: '$0 / Free Forever' },
    { feature: 'Generation Limits', value: 'Unlimited Generations & Exports' },
    { feature: 'Account & Sign-up', value: 'None (No account or login required)' },
    { feature: 'Watermarks', value: 'Zero Watermarks' },
    { feature: 'Offline Operation', value: '100% Offline & Private' },
    { feature: 'Export Formats', value: 'PNG (up to 2048px) & Vector SVG' },
    { feature: 'Built-in Scanner', value: 'Included (Webcam & Image upload)' },
    { feature: 'Logo Embedding', value: 'Included (PNG, JPG, SVG + auto error correction)' },
    { feature: 'Windows Installer', value: 'Standalone NSIS Setup (.exe)' }
  ];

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
          <motion.div variants={itemVariants} className={styles.brandPill}>
            <Sparkles size={14} />
            <span>AntVerse Desktop Studio • v1.0.0</span>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.logoWrapper}>
            <Image 
              src="/images/logos/qrio.png"
              alt="Qrio Logo"
              fill
              draggable={false}
              style={{ objectFit: 'contain', pointerEvents: 'none' }}
              priority
            />
          </motion.div>
          
          <motion.h1 variants={itemVariants} className={styles.title}>
            Qrio
          </motion.h1>

          <motion.h2 variants={itemVariants} className={styles.tagline}>
            Scan the world. Create your code.
          </motion.h2>
          
          <motion.p variants={itemVariants} className={styles.subtitle}>
            A modern, desktop-first QR Code generator, customization studio, and reader for Windows. 100% offline, zero cloud tracking, no accounts, and completely free.
          </motion.p>
          
          <motion.div variants={itemVariants} className={styles.badgeRow}>
            <span className={`${styles.badge} ${styles.badgeAccent}`}>
              <Laptop size={14} /> Windows 10 / 11 64-bit
            </span>
            <span className={styles.badge}>
              <ShieldCheck size={14} /> 100% Offline & Private
            </span>
            <span className={styles.badge}>
              <QrCode size={14} /> Vector SVG & Ultra-HD PNG
            </span>
            <span className={styles.badge}>
              <Sparkles size={14} /> Free Forever
            </span>
          </motion.div>

          <motion.div variants={itemVariants} className={styles.heroActions}>
            <Link 
              href="https://github.com/Antriksh-op/Project-Qrio-releases/releases/download/v1.0.0/Qrio.Setup.1.0.0.exe" 
              className={styles.primaryDownloadBtn}
            >
              <Download size={20} />
              Download Qrio for Windows (v1.0.0)
            </Link>

            <Link 
              href="https://github.com/Antriksh-op/Project-Qrio-releases" 
              target="_blank"
              rel="noopener noreferrer"
              className={styles.secondaryBtn}
            >
              <GithubIcon size={20} />
              View on GitHub
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Feature Highlight Cards (6 Key Pillars) */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Precision Engineered for Windows</h2>
          <p className={styles.sectionDesc}>
            Combining rich customization with unmatched offline privacy and production-grade export fidelity.
          </p>
        </div>

        <div className={styles.featuresGrid}>
          {features.map((feat, index) => {
            const Icon = feat.icon;
            return (
              <motion.div 
                key={feat.title}
                className={styles.featureCard}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className={styles.iconWrapper}>
                  <Icon size={26} />
                </div>
                <h3 className={styles.cardTitle}>{feat.title}</h3>
                <p className={styles.cardDesc}>{feat.desc}</p>
                
                <div className={styles.pillList}>
                  {feat.pills.map((pill) => (
                    <span key={pill} className={styles.pillItem}>
                      {pill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Visual Themes & Accents Section */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Handcrafted Visual Themes</h2>
          <p className={styles.sectionDesc}>
            Seamlessly adapts to your setup with Light, Dark, and System modes, accompanied by 5 vibrant AntVerse accent skins.
          </p>
        </div>

        <div className={styles.themesGrid}>
          {themes.map((theme) => (
            <motion.div 
              key={theme.name}
              className={styles.themeCard}
              whileHover={{ scale: 1.03 }}
              transition={{ duration: 0.2 }}
            >
              <div 
                className={styles.themePreview}
                style={{ background: theme.bg, border: theme.border }}
              >
                <QrCode size={30} color={theme.accent} />
              </div>
              <h4 className={styles.themeName}>{theme.name}</h4>
              <p className={styles.themePalette}>{theme.palette}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Pricing & Download Tier Table */}
      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Transparent & 100% Free</h2>
          <p className={styles.sectionDesc}>
            No subscriptions. No upsells. No cloud lock-in. Just clean, powerful software for your desktop.
          </p>
        </div>

        <div className={styles.pricingCard}>
          <div className={styles.pricingGlow} />

          <div className={styles.pricingHeader}>
            <div>
              <div className={styles.pricingPlan}>
                Free Community Edition
                <span className={styles.planTag}>Zero Cost</span>
              </div>
              <p style={{ color: '#94a3b8', marginTop: '0.4rem', fontSize: '0.95rem' }}>
                Full feature access for designers, developers, marketers, and power users.
              </p>
            </div>

            <div className={styles.priceTag}>
              $0
              <span className={styles.priceSub}>/ Free Forever</span>
            </div>
          </div>

          <div className={styles.tableWrapper}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Capability</th>
                  <th>Free Tier Specification</th>
                </tr>
              </thead>
              <tbody>
                {tierSpecs.map((row) => (
                  <tr key={row.feature}>
                    <td>{row.feature}</td>
                    <td>{row.value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className={styles.pricingAction}>
            <Link 
              href="https://github.com/Antriksh-op/Project-Qrio-releases/releases/download/v1.0.0/Qrio.Setup.1.0.0.exe" 
              className={styles.primaryDownloadBtn}
            >
              <Download size={20} />
              Download Free (v1.0.0)
            </Link>
            <p className={styles.noteText}>
              Windows 10 / 11 64-bit standalone installer • Verified safe & offline
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
