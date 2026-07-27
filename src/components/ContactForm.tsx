'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Send } from 'lucide-react';
import MagneticButton from './MagneticButton';
import styles from './ContactForm.module.css';

export default function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate network request
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1500);
  };

  return (
    <div style={{ position: 'relative', width: '100%' }}>
      <AnimatePresence mode="wait">
        {!isSubmitted ? (
          <motion.form
            key="form"
            className={styles.formContainer}
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
            transition={{ duration: 0.4 }}
          >
            <div className={styles.inputGroup}>
              <input type="text" id="name" className={styles.input} placeholder="John Doe" required />
              <label htmlFor="name" className={styles.label}>Full Name</label>
            </div>
            
            <div className={styles.inputGroup}>
              <input type="email" id="email" className={styles.input} placeholder="john@example.com" required />
              <label htmlFor="email" className={styles.label}>Email Address</label>
            </div>

            <div className={styles.inputGroup}>
              <input type="tel" id="phone" className={styles.input} placeholder="+1 (555) 000-0000" />
              <label htmlFor="phone" className={styles.label}>Phone Number (Optional)</label>
            </div>
            
            <div className={styles.inputGroup}>
              <textarea id="message" className={`${styles.input} ${styles.textarea}`} placeholder="How can we help you?" required />
              <label htmlFor="message" className={styles.label}>Your Query</label>
            </div>

            <MagneticButton 
              variant="primary" 
              style={{ padding: '1rem', marginTop: '1rem', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '0.5rem' }}
            >
              {isSubmitting ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                  style={{ width: '20px', height: '20px', border: '2px solid rgba(255,255,255,0.3)', borderTopColor: 'white', borderRadius: '50%' }}
                />
              ) : (
                <>
                  <span>Send Message</span>
                  <Send size={18} />
                </>
              )}
            </MagneticButton>
          </motion.form>
        ) : (
          <motion.div
            key="success"
            className={styles.successMessage}
            initial={{ opacity: 0, scale: 0.8, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', damping: 20, stiffness: 100 }}
          >
            <motion.div 
              className={styles.successIcon}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring', damping: 12, stiffness: 200 }}
            >
              <Check size={32} strokeWidth={3} />
            </motion.div>
            <h3 className={styles.successTitle}>Message Sent</h3>
            <p className={styles.successText}>
              Thanks for reaching out! We've received your query and will get back to you shortly.
            </p>
            <MagneticButton 
              variant="glass" 
              onClick={() => setIsSubmitted(false)}
              style={{ marginTop: '1rem' }}
            >
              Send Another
            </MagneticButton>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
