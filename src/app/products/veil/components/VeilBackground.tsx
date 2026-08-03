'use client';

import React, { useEffect, useRef } from 'react';
import styles from '../veil.module.css';

export default function VeilBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: {x: number, y: number, r: number, vx: number, vy: number, alpha: number}[] = [];
    const numParticles = 120;
    
    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const mouse = { x: width / 2, y: height / 2, targetX: width / 2, targetY: height / 2 };
    
    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
    };
    
    window.addEventListener('mousemove', handleMouseMove);

    const handleResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', handleResize);

    // Initialize particles
    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2 + 0.5,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        alpha: Math.random() * 0.4 + 0.1
      });
    }

    let animationFrameId: number;
    let scrollY = 0;

    const handleScroll = () => {
      scrollY = window.scrollY;
    };
    window.addEventListener('scroll', handleScroll);

    const draw = () => {
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, width, height);
      
      // Smooth mouse follow for ambient light
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Draw ambient glow at mouse position
      const gradient = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 800);
      
      // Calculate overdrive factor based on scroll depth (for Final CTA)
      const docHeight = document.body.scrollHeight - window.innerHeight;
      const scrollProgress = docHeight > 0 ? scrollY / docHeight : 0;
      
      const r = Math.floor(16 - (scrollProgress * 10)); // Shifts slightly toward cyan/darker at bottom
      const g = Math.floor(185 - (scrollProgress * 50));
      const b = Math.floor(129 + (scrollProgress * 80));
      
      gradient.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${0.1 + scrollProgress * 0.05})`);
      gradient.addColorStop(0.5, `rgba(6, 182, 212, ${0.03 + scrollProgress * 0.02})`);
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Update and draw particles
      particles.forEach(p => {
        p.x += p.vx;
        // Parallax effect on y based on scroll
        const parallaxY = p.y - (scrollY * p.r * 0.1) % height;
        
        let drawY = parallaxY;
        if (drawY < 0) drawY += height;
        if (drawY > height) drawY -= height;

        ctx.beginPath();
        ctx.arc(p.x, drawY, p.r, 0, Math.PI * 2);
        
        // Particles glow slightly more at the bottom
        ctx.fillStyle = `rgba(16, 185, 129, ${p.alpha + scrollProgress * 0.2})`;
        ctx.fill();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      <canvas 
        ref={canvasRef} 
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100vw',
          height: '100vh',
          zIndex: 0,
          pointerEvents: 'none'
        }}
      />
      <div className={styles.scanlines} />
    </>
  );
}
