'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function DinoXDashboardPage() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden', background: '#000' }}>
      
      {/* 1. Full Screen Background Image */}
      <Image 
        src='/images/dinox-bg-new.jpg' 
        alt='DinoX World' 
        fill 
        style={{ objectFit: 'cover', objectPosition: 'center', zIndex: 0 }} 
        priority
      />

      {/* 2. Glassmorphic UI Overlay Layer */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 10, display: 'flex', flexDirection: 'column', padding: '2rem' }}>
        
        {/* Top Navbar Area (if needed to blend with site navbar, we can leave space) */}
        <div style={{ height: '80px' }} />

        {/* Main Content Flex */}
        <div style={{ flex: 1, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          
          {/* Left Sidebar Overlay (Aligned with the wooden sign in the bg) */}
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            style={{ 
              width: '250px', 
              padding: '2rem', 
              display: 'flex', 
              flexDirection: 'column', 
              gap: '1.5rem',
              // We use a subtle glass effect so it blends with the wooden sign behind it, or we make it transparent if the sign is fully baked in.
              background: 'rgba(0,0,0,0.4)',
              backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.1)',
              borderRadius: '20px',
              marginLeft: '2rem'
            }}
          >
            {[
              { id: 'universes', label: 'Universes', icon: '🌐' },
              { id: 'my-dino', label: 'My Dino', icon: '🦖' },
              { id: 'missions', label: 'Missions', icon: '📜' },
              { id: 'minigames', label: 'Mini Games', icon: '🎮' },
              { id: 'sandbox', label: 'Sandbox', icon: '💻' },
              { id: 'community', label: 'Community', icon: '👥' },
              { id: 'dinocoins', label: 'DinoCoins', icon: '🪙' }
            ].map(item => (
              <Link key={item.id} href={`#${item.id}`} style={{ display: 'flex', alignItems: 'center', gap: '1rem', color: '#fff', textDecoration: 'none', fontSize: '1.1rem', fontWeight: 'bold', padding: '0.5rem', borderRadius: '10px', transition: 'background 0.2s' }} className='hover-bg-white-10'>
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            ))}
          </motion.div>

          {/* Center Call to Action */}
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', height: '100%', paddingBottom: '10vh' }}>
             <motion.div
               initial={{ y: 50, opacity: 0 }}
               animate={{ y: 0, opacity: 1 }}
               transition={{ duration: 1, delay: 1 }}
             >
                <Link href='/products/dinox/play' style={{
                  padding: '1.2rem 3rem',
                  fontSize: '1.5rem',
                  fontWeight: 'bold',
                  color: '#fff',
                  background: 'linear-gradient(90deg, #ff9900, #ff5500)',
                  border: 'none',
                  borderRadius: '50px',
                  textDecoration: 'none',
                  boxShadow: '0 0 30px rgba(255, 100, 0, 0.5)',
                  textTransform: 'uppercase',
                  letterSpacing: '2px'
                }}>
                  Enter DinoX
                </Link>
             </motion.div>
          </div>

          {/* Right Terminal Overlay (Aligned with the stone terminal) */}
          <motion.div
             initial={{ x: 50, opacity: 0 }}
             animate={{ x: 0, opacity: 1 }}
             transition={{ duration: 1, delay: 0.8 }}
             style={{
               width: '300px',
               height: '400px',
               marginRight: '2rem',
               background: 'rgba(0,20,40,0.6)',
               backdropFilter: 'blur(10px)',
               border: '1px solid rgba(0, 200, 255, 0.3)',
               borderRadius: '20px',
               padding: '1.5rem',
               display: 'flex',
               flexDirection: 'column',
               boxShadow: '0 0 40px rgba(0, 200, 255, 0.1)'
             }}
          >
             <h3 style={{ color: '#00f0ff', fontSize: '1rem', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '1rem', borderBottom: '1px solid rgba(0,200,255,0.3)', paddingBottom: '0.5rem' }}>System Terminal</h3>
             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '0.8rem', color: '#fff', fontSize: '0.9rem', fontFamily: 'monospace' }}>
               <p style={{ color: '#00f0ff' }}>{'>'} User: Explorer_01</p>
               <p>{'>'} Level: <span style={{ color: '#ffea00' }}>24</span></p>
               <p>{'>'} Rank: <span style={{ color: '#ff3366' }}>Apex Hunter</span></p>
               <p>{'>'} Network: <span style={{ color: '#00ff66' }}>Online</span></p>
               <div style={{ marginTop: 'auto', textAlign: 'center' }}>
                  <div style={{ display: 'inline-block', width: '80px', height: '80px', borderRadius: '50%', border: '2px dashed #00f0ff', animation: 'spin 10s linear infinite' }}>
                    {/* Fake radar animation */}
                  </div>
               </div>
             </div>
          </motion.div>

        </div>
      </div>
      
      {/* Global styles for this specific page */}
      <style dangerouslySetInnerHTML={{__html: `
        .hover-bg-white-10:hover {
          background: rgba(255,255,255,0.1);
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}} />
    </div>
  );
}
