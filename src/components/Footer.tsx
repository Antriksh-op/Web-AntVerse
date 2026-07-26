import React from 'react';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--glass-border)',
      padding: '4rem 1.5rem 2rem',
      marginTop: '6rem',
      background: 'var(--background)',
      position: 'relative',
      zIndex: 10
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <h3 style={{ fontFamily: 'var(--font-outfit)', fontSize: '1.5rem', marginBottom: '1rem' }}>AntVerse</h3>
            <p style={{ color: 'var(--text-secondary)', maxWidth: '300px' }}>
              Imagine. Build. Evolve. A premium software platform where every product is designed with care.
            </p>
          </div>
          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h4 style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Platform</h4>
              <Link href="/products" style={{ color: 'var(--text-secondary)' }}>Products</Link>
              <Link href="/pricing" style={{ color: 'var(--text-secondary)' }}>Pricing</Link>
              <Link href="/download" style={{ color: 'var(--text-secondary)' }}>Downloads</Link>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <h4 style={{ color: 'var(--text-primary)', fontWeight: 600 }}>Company</h4>
              <Link href="/about" style={{ color: 'var(--text-secondary)' }}>About</Link>
              <Link href="/contact" style={{ color: 'var(--text-secondary)' }}>Contact</Link>
              <Link href="/philosophy" style={{ color: 'var(--text-secondary)' }}>Philosophy</Link>
            </div>
          </div>
        </div>
        
        <div style={{
          borderTop: '1px solid var(--glass-border)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          color: 'var(--text-secondary)',
          fontSize: '0.9rem',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p>© {new Date().getFullYear()} AntVerse. All rights reserved.</p>
          <div style={{ display: 'flex', gap: '1.5rem' }}>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
