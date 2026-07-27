'use client';

import React, { useState, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProductGalleryImage } from '@/types/product-config';
import Section from '@/components/Section';

function ComparisonSlider({ before, after, aspectRatio }: { before: string; after: string; aspectRatio: string }) {
  const [position, setPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const updatePosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const pct = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(pct);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updatePosition(e.clientX);
  };
  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) updatePosition(e.clientX);
  };
  const handleMouseUp = () => setIsDragging(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updatePosition(e.touches[0].clientX);
  };
  const handleTouchMove = (e: React.TouchEvent) => {
    if (isDragging) updatePosition(e.touches[0].clientX);
  };
  const handleTouchEnd = () => setIsDragging(false);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: aspectRatio,
        borderRadius: '16px',
        overflow: 'hidden',
        cursor: isDragging ? 'grabbing' : 'grab',
        border: '1px solid var(--glass-border)',
        boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
        userSelect: 'none',
      }}
    >
      {/* Before image (full) */}
      <div style={{ position: 'absolute', inset: 0 }}>
        <Image src={before} alt="Before" fill style={{ objectFit: 'contain' }} priority />
      </div>

      {/* After image (clipped) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: `inset(0 0 0 ${position}%)`,
          transition: isDragging ? 'none' : 'clip-path 0.05s',
        }}
      >
        <Image src={after} alt="After" fill style={{ objectFit: 'contain' }} priority />
      </div>

      {/* Divider line */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: `${position}%`,
          transform: 'translateX(-50%)',
          width: '2px',
          background: 'rgba(255,255,255,0.9)',
          boxShadow: '0 0 10px rgba(255,255,255,0.5)',
          pointerEvents: 'none',
        }}
      />

      {/* Handle circle */}
      <div
        style={{
          position: 'absolute',
          top: '50%',
          left: `${position}%`,
          transform: 'translate(-50%, -50%)',
          width: '44px',
          height: '44px',
          borderRadius: '50%',
          background: 'rgba(255,255,255,0.95)',
          backdropFilter: 'blur(8px)',
          boxShadow: '0 4px 20px rgba(0,0,0,0.4)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '14px',
          fontWeight: 700,
          color: '#333',
          pointerEvents: 'none',
          gap: '2px',
          transition: isDragging ? 'none' : 'left 0.05s',
        }}
      >
        <span style={{ transform: 'scaleX(-1)' }}>‹</span>
        <span>›</span>
      </div>

      {/* Labels */}
      <div style={{ position: 'absolute', top: '12px', left: '12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', borderRadius: '6px', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 600, color: '#fff', letterSpacing: '0.5px', pointerEvents: 'none' }}>
        Light
      </div>
      <div style={{ position: 'absolute', top: '12px', right: '12px', background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)', borderRadius: '6px', padding: '4px 10px', fontSize: '0.75rem', fontWeight: 600, color: '#fff', letterSpacing: '0.5px', pointerEvents: 'none' }}>
        Dark
      </div>
    </div>
  );
}

export default function ProductGallery({ images }: { images: ProductGalleryImage[] }) {
  if (!images || images.length === 0) return null;

  return (
    <Section style={{ padding: '4rem 0', maxWidth: '100%' }}>
      <div style={{ padding: '0 5%' }}>
        <h2 style={{ fontSize: '2rem', marginBottom: '3rem', textAlign: 'center' }}>In Action</h2>
      </div>

      <div style={{
        display: 'flex',
        gap: '2rem',
        padding: '1rem 5% 1rem calc(5% + 0px)',
        paddingRight: '5%',
        overflowX: 'auto',
        overflowY: 'visible',
        alignItems: 'flex-start',
        scrollSnapType: 'x mandatory',
        WebkitOverflowScrolling: 'touch',
        scrollbarWidth: 'none',
        /* Ensure last item is not cut off */
        boxSizing: 'border-box',
      }}>
        {images.map((img, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
            style={{
              width: img.width || '800px',
              maxWidth: '85vw',
              flexShrink: 0,
              scrollSnapAlign: 'center',
              display: 'flex',
              flexDirection: 'column',
              gap: '1rem',
            }}
          >
            {img.compareImage ? (
              <ComparisonSlider before={img.image} after={img.compareImage} aspectRatio={img.aspectRatio || '16/9'} />
            ) : (
              <div style={{
                position: 'relative',
                width: '100%',
                aspectRatio: img.aspectRatio || '16/9',
                borderRadius: '16px',
                overflow: 'hidden',
                border: '1px solid var(--glass-border)',
                boxShadow: '0 20px 40px rgba(0,0,0,0.3)',
                background: 'rgba(255,255,255,0.02)',
              }}>
                <Image src={img.image} alt={img.title} fill style={{ objectFit: 'contain' }} />
              </div>
            )}
            <div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{img.title}</h3>
              <p style={{ color: 'var(--text-secondary)' }}>{img.description}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </Section>
  );
}
