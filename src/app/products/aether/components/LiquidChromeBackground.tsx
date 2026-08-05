'use client';

import React, { useEffect, useRef } from 'react';

interface Point {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  radius: number;
  hue: number;
}

export default function LiquidChromeBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999, active: false });
  const rafRef = useRef<number>(0);
  const pointsRef = useRef<Point[]>([]);
  const timeRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    // Ripple points
    const ripples: Array<{ x: number; y: number; r: number; maxR: number; alpha: number; speed: number }> = [];

    const addRipple = (x: number, y: number) => {
      ripples.push({ x, y, r: 0, maxR: 180 + Math.random() * 120, alpha: 0.35, speed: 2.5 + Math.random() * 2 });
    };

    // Auto-ambient ripples
    const ambientInterval = setInterval(() => {
      const x = Math.random() * width;
      const y = Math.random() * height;
      addRipple(x, y);
    }, 1800);

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY, active: true };
      if (Math.random() < 0.15) addRipple(e.clientX, e.clientY);
    };
    const onMouseLeave = () => { mouseRef.current.active = false; };
    const onTouch = (e: TouchEvent) => {
      const t = e.touches[0];
      mouseRef.current = { x: t.clientX, y: t.clientY, active: true };
      addRipple(t.clientX, t.clientY);
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseleave', onMouseLeave);
    window.addEventListener('touchmove', onTouch);

    const onResize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;
    };
    window.addEventListener('resize', onResize);

    const draw = () => {
      timeRef.current += 0.003;
      const t = timeRef.current;

      // === Background: deep obsidian with subtle chrome gradient ===
      const bg = ctx.createRadialGradient(width * 0.5, height * 0.4, 0, width * 0.5, height * 0.4, Math.max(width, height) * 0.9);
      bg.addColorStop(0, '#0c0c14');
      bg.addColorStop(0.5, '#080810');
      bg.addColorStop(1, '#04040a');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // === Flowing chrome aura bands ===
      for (let i = 0; i < 4; i++) {
        const phase = t * 0.4 + i * (Math.PI / 2);
        const cx = width * (0.2 + 0.6 * Math.sin(phase * 0.7 + i));
        const cy = height * (0.2 + 0.6 * Math.cos(phase * 0.5 + i * 0.8));
        const rx = width * (0.25 + 0.1 * Math.sin(phase));
        const ry = height * (0.2 + 0.1 * Math.cos(phase * 1.2));

        const grd = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(rx, ry));

        // Chrome palette: silver whites, steel blues, icy teals
        const palettes = [
          ['rgba(140,160,200,0.06)', 'rgba(80,120,180,0.03)', 'rgba(0,0,0,0)'],
          ['rgba(180,195,220,0.05)', 'rgba(60,100,160,0.025)', 'rgba(0,0,0,0)'],
          ['rgba(100,140,200,0.07)', 'rgba(40,80,140,0.03)', 'rgba(0,0,0,0)'],
          ['rgba(160,180,220,0.055)', 'rgba(70,110,170,0.025)', 'rgba(0,0,0,0)'],
        ];
        const pal = palettes[i];
        grd.addColorStop(0, pal[0]);
        grd.addColorStop(0.5, pal[1]);
        grd.addColorStop(1, pal[2]);

        ctx.save();
        ctx.fillStyle = grd;
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, phase * 0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // === Mouse chromatic glow ===
      const { x: mx, y: my, active } = mouseRef.current;
      if (active && mx > 0) {
        const mg = ctx.createRadialGradient(mx, my, 0, mx, my, 200);
        mg.addColorStop(0, 'rgba(160,185,230,0.12)');
        mg.addColorStop(0.4, 'rgba(100,140,210,0.05)');
        mg.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = mg;
        ctx.beginPath();
        ctx.arc(mx, my, 200, 0, Math.PI * 2);
        ctx.fill();
      }

      // === Ripples ===
      for (let i = ripples.length - 1; i >= 0; i--) {
        const rip = ripples[i];
        rip.r += rip.speed;
        rip.alpha *= 0.975;

        if (rip.alpha < 0.005 || rip.r > rip.maxR) {
          ripples.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.strokeStyle = `rgba(160,195,240,${rip.alpha})`;
        ctx.lineWidth = 1.5;
        ctx.shadowBlur = 12;
        ctx.shadowColor = 'rgba(120,160,230,0.4)';
        ctx.beginPath();
        ctx.arc(rip.x, rip.y, rip.r, 0, Math.PI * 2);
        ctx.stroke();

        // Inner ring, brighter
        if (rip.r > 20) {
          ctx.strokeStyle = `rgba(200,220,255,${rip.alpha * 0.5})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, rip.r * 0.6, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.restore();
      }

      // === Floating chrome dust specks ===
      const numSpecks = 60;
      for (let i = 0; i < numSpecks; i++) {
        const seed = i * 137.508;
        const px = ((Math.sin(seed) * 0.5 + 0.5) * width + Math.sin(t * 0.3 + seed) * 40);
        const py = ((Math.cos(seed * 0.7) * 0.5 + 0.5) * height + Math.cos(t * 0.2 + seed * 0.5) * 30);
        const alpha = (0.3 + 0.7 * Math.sin(t * 0.8 + seed)) * 0.4;
        const sz = 0.8 + 1.5 * Math.abs(Math.sin(seed * 0.3));

        ctx.save();
        ctx.globalAlpha = Math.max(0, alpha);
        ctx.fillStyle = i % 3 === 0 ? 'rgba(180,200,240,1)' : i % 3 === 1 ? 'rgba(140,170,220,1)' : 'rgba(200,215,255,1)';
        ctx.shadowBlur = 6;
        ctx.shadowColor = 'rgba(150,180,255,0.8)';
        ctx.beginPath();
        ctx.arc(px, py, sz, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // === Horizontal chrome scan line (very subtle) ===
      const scanY = ((t * 60) % (height + 200)) - 100;
      const scanGrd = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30);
      scanGrd.addColorStop(0, 'rgba(0,0,0,0)');
      scanGrd.addColorStop(0.5, 'rgba(150,185,240,0.02)');
      scanGrd.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = scanGrd;
      ctx.fillRect(0, scanY - 30, width, 60);

      rafRef.current = requestAnimationFrame(draw);
    };

    // Initial ripples
    setTimeout(() => addRipple(width * 0.3, height * 0.5), 200);
    setTimeout(() => addRipple(width * 0.7, height * 0.4), 800);

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearInterval(ambientInterval);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseleave', onMouseLeave);
      window.removeEventListener('touchmove', onTouch);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: 0,
        pointerEvents: 'none',
      }}
    />
  );
}
