'use client';

import React, { useEffect, useRef } from 'react';

export default function LowPolyBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let points: any[] = [];
    let triangles: any[] = [];
    let animationFrameId: number;

    const pointGap = 120;
    const variance = 0.6; // How much points can move from their grid center

    // Mouse position for lighting
    let mouse = { x: -1000, y: -1000 };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    window.addEventListener('mousemove', handleMouseMove);

    const init = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width;
      canvas.height = height;

      const cols = Math.floor(width / pointGap) + 3;
      const rows = Math.floor(height / pointGap) + 3;

      points = [];
      triangles = [];

      // Create grid of points
      for (let i = -1; i < cols; i++) {
        for (let j = -1; j < rows; j++) {
          const x = i * pointGap + (j % 2 === 0 ? 0 : pointGap / 2);
          const y = j * pointGap;
          
          points.push({
            originX: x,
            originY: y,
            x: x + (Math.random() - 0.5) * pointGap * variance,
            y: y + (Math.random() - 0.5) * pointGap * variance,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            col: i,
            row: j
          });
        }
      }

      // Create triangles
      const getPoint = (c: number, r: number) => points.find(p => p.col === c && p.row === r);

      for (let i = -1; i < cols - 1; i++) {
        for (let j = -1; j < rows - 1; j++) {
          const p1 = getPoint(i, j);
          const p2 = getPoint(i + 1, j);
          const p3 = getPoint(i, j + 1);
          const p4 = getPoint(i + 1, j + 1);

          if (j % 2 === 0) {
            if (p1 && p2 && p3) triangles.push([p1, p2, p3]);
            if (p2 && p3 && p4) triangles.push([p2, p4, p3]);
          } else {
            if (p1 && p2 && p4) triangles.push([p1, p2, p4]);
            if (p1 && p3 && p4) triangles.push([p1, p4, p3]);
          }
        }
      }
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // Update points
      points.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        // Bounce back to origin area
        if (Math.abs(p.x - p.originX) > pointGap * variance) p.vx *= -1;
        if (Math.abs(p.y - p.originY) > pointGap * variance) p.vy *= -1;
      });

      // Draw triangles
      triangles.forEach(t => {
        const [p1, p2, p3] = t;
        
        // Calculate center of triangle for lighting
        const cx = (p1.x + p2.x + p3.x) / 3;
        const cy = (p1.y + p2.y + p3.y) / 3;

        // Calculate distance to mouse
        const dx = mouse.x - cx;
        const dy = mouse.y - cy;
        const dist = Math.sqrt(dx * dx + dy * dy);

        // Calculate color based on distance
        const maxDist = 600;
        let intensity = 1 - Math.min(dist / maxDist, 1);
        
        // Base color is dark grey, lights up to lighter grey
        const r = Math.floor(15 + intensity * 60);
        const g = Math.floor(15 + intensity * 60);
        const b = Math.floor(20 + intensity * 60);
        
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.closePath();

        ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(255, 255, 255, 0.03)`;
        ctx.lineWidth = 1;
        ctx.stroke();
      });

      animationFrameId = requestAnimationFrame(draw);
    };

    const handleResize = () => {
      init();
    };

    window.addEventListener('resize', handleResize);
    
    init();
    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationFrameId);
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
        zIndex: -2,
        background: '#0f0f13',
        pointerEvents: 'none',
      }}
    />
  );
}
