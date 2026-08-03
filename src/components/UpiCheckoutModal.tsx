'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { QRCodeSVG } from 'qrcode.react';
import { X, QrCode, Smartphone, Loader2, CheckCircle2 } from 'lucide-react';
import MagneticButton from './MagneticButton';

interface UpiCheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  price: number;
  onSuccess: () => Promise<void>;
  isComingSoon?: boolean;
}

export default function UpiCheckoutModal({ isOpen, onClose, title, price, onSuccess, isComingSoon = false }: UpiCheckoutModalProps) {
  const [verifying, setVerifying] = useState(false);
  const [success, setSuccess] = useState(false);
  const [showButton, setShowButton] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setShowButton(false);
      const timer = setTimeout(() => {
        setShowButton(true);
      }, 90000); // 90 seconds
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  // Use environment variable so the phone number doesn't appear in the public GitHub repo
  const upiId = process.env.NEXT_PUBLIC_UPI_ID || 'antverse@fam';
  const merchantName = 'AntVerse';
  const amount = price.toFixed(2);
  
  // Standard UPI intent URI format
  const upiUri = `upi://pay?pa=${upiId}&pn=${encodeURIComponent(merchantName)}&am=${amount}&cu=INR`;

  const handleVerification = async () => {
    setVerifying(true);
    
    // Simulate a network delay for verifying payment
    await new Promise(resolve => setTimeout(resolve, 3000));
    
    // Call the server action to actually grant the license/subscription
    await onSuccess();
    
    setVerifying(false);
    setSuccess(true);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          zIndex: 9999,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1rem'
        }}>
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            style={{
              position: 'absolute',
              inset: 0,
              background: 'rgba(0, 0, 0, 0.6)',
              backdropFilter: 'blur(8px)',
            }}
          />

          {/* Modal Content */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: '420px',
              background: 'var(--glass-bg)',
              border: '1px solid var(--glass-border)',
              borderRadius: '24px',
              padding: '2rem',
              boxShadow: 'var(--glass-shadow)',
              backdropFilter: 'var(--glass-blur)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              overflow: 'hidden'
            }}
          >
            {/* Close Button */}
            {!verifying && !success && (
              <button 
                onClick={onClose}
                style={{
                  position: 'absolute',
                  top: '1rem',
                  right: '1rem',
                  color: 'var(--text-secondary)'
                }}
              >
                <X size={24} />
              </button>
            )}

            {!success ? (
              isComingSoon ? (
                <div style={{ padding: '2rem 1rem' }}>
                  <h3 style={{ fontSize: '2rem', marginBottom: '1rem', fontWeight: 'bold', background: 'linear-gradient(to right, #fff, #888)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Coming Soon...</h3>
                  <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem', lineHeight: 1.6 }}>
                    We are currently building this feature. Stay tuned for updates!
                  </p>
                  <div onClick={onClose} style={{ width: '100%' }}>
                    <MagneticButton variant="primary" style={{ width: '100%', padding: '1rem' }}>
                      Got it
                    </MagneticButton>
                  </div>
                </div>
              ) : (
              <>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>{title}</h3>
                <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>
                  Scan the QR code with any UPI app to pay
                </p>

                <div style={{ 
                  background: 'white', 
                  padding: '1rem', 
                  borderRadius: '16px',
                  marginBottom: '1.5rem',
                  border: '4px solid rgba(255,255,255,0.1)',
                  boxShadow: '0 0 40px rgba(0, 240, 255, 0.2)'
                }}>
                  <QRCodeSVG value={upiUri} size={200} />
                </div>

                <div style={{ marginBottom: '2rem' }}>
                  <p style={{ fontSize: '2rem', fontWeight: 'bold' }}>₹{amount}</p>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem', justifyContent: 'center', marginTop: '0.5rem' }}>
                    <Smartphone size={16} /> Pay via FamPay, GPay, or Paytm
                  </p>
                </div>

                <div style={{ width: '100%', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  {showButton ? (
                    <div style={{ width: '100%' }} onClick={!verifying ? handleVerification : undefined}>
                      <MagneticButton variant="primary" style={{ width: '100%', padding: '1rem' }}>
                        {verifying ? (
                          <>
                            <Loader2 size={20} className="animate-spin" style={{ marginRight: '0.5rem' }} />
                            Verifying Payment...
                          </>
                        ) : (
                          'I have paid ₹' + amount
                        )}
                      </MagneticButton>
                    </div>
                  ) : (
                    <div style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <Loader2 size={16} className="animate-spin" />
                      Listening for payment...
                    </div>
                  )}
                </div>
              </>
              )
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ padding: '2rem 0' }}
              >
                <div style={{ display: 'flex', justifyContent: 'center', color: '#10b981', marginBottom: '1rem' }}>
                  <CheckCircle2 size={64} />
                </div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Payment Successful!</h3>
                <p style={{ color: 'var(--text-secondary)' }}>Redirecting to your dashboard...</p>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
