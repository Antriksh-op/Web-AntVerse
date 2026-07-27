'use client';

import React, { useState, useRef, useCallback } from 'react';
import Image from 'next/image';

export default function ComparisonSlider({ before, after, aspectRatio }: { before: string; after: string; aspectRatio: string }) {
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
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        <Image src={before} alt="Before" fill style={{ objectFit: 'cover' }} priority draggable={false} />
      </div>

      {/* After image (clipped) */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          clipPath: `inset(0 0 0 ${position}%)`,
          transition: isDragging ? 'none' : 'clip-path 0.05s',
          pointerEvents: 'none',
        }}
      >
        <Image src={after} alt="After" fill style={{ objectFit: 'cover' }} priority draggable={false} />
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
          width: '32px',
          height: '32px',
          background: 'rgba(255,255,255,0.9)',
          borderRadius: '50%',
          boxShadow: '0 0 15px rgba(0,0,0,0.3)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}
      >
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 3 12 9 6" />
          <polyline points="15 18 21 12 15 6" />
        </svg>
      </div>
      
      {/* Labels */}
      <div style={{
        position: 'absolute',
        top: '1rem',
        left: '1rem',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: 600,
        color: 'white',
        border: '1px solid rgba(255,255,255,0.1)',
        pointerEvents: 'none',
      }}>Light</div>
      <div style={{
        position: 'absolute',
        top: '1rem',
        right: '1rem',
        background: 'rgba(0,0,0,0.6)',
        backdropFilter: 'blur(10px)',
        padding: '4px 12px',
        borderRadius: '20px',
        fontSize: '0.8rem',
        fontWeight: 600,
        color: 'white',
        border: '1px solid rgba(255,255,255,0.1)',
        pointerEvents: 'none',
      }}>Dark</div>
    </div>
  );
}
