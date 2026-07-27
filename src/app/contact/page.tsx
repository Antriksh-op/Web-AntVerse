'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MessageSquare, MapPin } from 'lucide-react';
import styles from './page.module.css';
import LowPolyBackground from '@/components/LowPolyBackground';
import ContactForm from '@/components/ContactForm';

export default function ContactPage() {
  return (
    <div className={styles.contactContainer}>
      <LowPolyBackground />
      
      {/* 3D Animated Background Orbs */}
      <motion.div 
        className={`${styles.orb} ${styles.orb1}`}
        animate={{ 
          x: [0, 50, 0], 
          y: [0, 30, 0],
          scale: [1, 1.1, 1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div 
        className={`${styles.orb} ${styles.orb2}`}
        animate={{ 
          x: [0, -40, 0], 
          y: [0, -50, 0],
          scale: [1, 1.2, 1]
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      <div className={styles.header}>
        <motion.h1 
          className={styles.title}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          Let's Start a Conversation
        </motion.h1>
        <motion.p 
          className={styles.subtitle}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Whether you have a question about our products, need support, or just want to say hi — we're here for you.
        </motion.p>
      </div>

      <div className={styles.contentWrapper}>
        <div className={styles.grid}>
          
          {/* Left Column: Info Cards */}
          <motion.div 
            className={styles.infoSection}
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={styles.infoCard}>
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <Mail size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>General Inquiries</span>
                  <a href="mailto:antverseofficial@gmail.com" className={styles.infoValue}>antverseofficial@gmail.com</a>
                </div>
              </div>
              
              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MessageSquare size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Support</span>
                  <a href="mailto:antverseofficial@gmail.com" className={styles.infoValue}>antverseofficial@gmail.com</a>
                </div>
              </div>

              <div className={styles.infoItem}>
                <div className={styles.iconWrapper}>
                  <MapPin size={24} />
                </div>
                <div className={styles.infoText}>
                  <span className={styles.infoLabel}>Headquarters</span>
                  <span className={styles.infoValue}>Delhi, India</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Form */}
          <motion.div 
            className={styles.formSection}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>Drop us a line</h2>
            <ContactForm />
          </motion.div>

        </div>
      </div>
    </div>
  );
}
