'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useScroll } from 'framer-motion';

class Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseAlpha: number;
  targetAlpha: number;

  constructor(width: number, height: number) {
    this.x = Math.random() * width;
    this.y = Math.random() * height;
    this.vx = (Math.random() - 0.5) * 0.2; // Very slow movement
    this.vy = (Math.random() - 0.5) * 0.2;
    this.radius = Math.random() * 1.5 + 0.5;
    this.baseAlpha = Math.random() * 0.5 + 0.1;
    this.targetAlpha = 0;
  }

  update(width: number, height: number, progress: number, mouseX: number, mouseY: number) {
    this.x += this.vx;
    this.y += this.vy;

    if (this.x < 0 || this.x > width) this.vx *= -1;
    if (this.y < 0 || this.y > height) this.vy *= -1;

    // Mouse interaction (subtle repulsion)
    if (mouseX !== -1000 && mouseY !== -1000) {
      const dx = mouseX - this.x;
      const dy = mouseY - this.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 150) {
        const force = (150 - dist) / 150;
        this.x -= (dx / dist) * force * 0.5;
        this.y -= (dy / dist) * force * 0.5;
      }
    }

    // Nodes become more visible as progress increases
    // progress is 0 to 1 based on scroll
    // Let's make some nodes appear early, some later
    const threshold = (this.x / width) * 0.5 + (this.y / height) * 0.5; // arbitrary distribution
    if (progress > threshold - 0.2) {
      this.targetAlpha = this.baseAlpha + (progress * 0.5);
    } else {
      this.targetAlpha = 0.05; // very dim initially
    }
    
    // Smooth alpha transition
    this.baseAlpha += (this.targetAlpha - this.baseAlpha) * 0.05;
  }

  draw(ctx: CanvasRenderingContext2D, overrideColor?: string | null) {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = overrideColor 
      ? overrideColor.replace('1)', `${this.baseAlpha})`) 
      : `rgba(79, 172, 254, ${this.baseAlpha})`;
    ctx.fill();
  }
}

export default function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const { scrollYProgress } = useScroll();
  const progressRef = useRef(0);
  const mouseRef = useRef({ x: -1000, y: -1000 });
  const hoverColorRef = useRef<string | null>(null);
  const overdriveRef = useRef<boolean>(false);
  
  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      progressRef.current = latest;
    });
  }, [scrollYProgress]);

  useEffect(() => {
    const handleTierHover = (e: Event) => {
      const customEvent = e as CustomEvent;
      hoverColorRef.current = customEvent.detail?.color || null;
      overdriveRef.current = customEvent.detail?.overdrive || false;
    };
    window.addEventListener('tierHover', handleTierHover);
    return () => window.removeEventListener('tierHover', handleTierHover);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let nodes: Node[] = [];

    const resize = () => {
      const parent = canvas.parentElement;
      if (parent) {
        const { clientWidth, clientHeight } = parent;
        canvas.width = clientWidth;
        canvas.height = clientHeight;
        setDimensions({ width: clientWidth, height: clientHeight });
        
        // Re-initialize nodes
        const nodeCount = Math.floor((clientWidth * clientHeight) / 15000); // density
        nodes = Array.from({ length: Math.min(nodeCount, 250) }, () => new Node(clientWidth, clientHeight));
      }
    };

    window.addEventListener('resize', resize);
    resize();

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      const p = progressRef.current; // 0 to 1
      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      // Update and draw nodes
      nodes.forEach(node => node.update(canvas.width, canvas.height, p, mx, my));
      nodes.forEach(node => node.draw(ctx, hoverColorRef.current));

      // Draw connections
      // Connection threshold increases with scroll progress
      let maxDist = 120 + (p * 50); 
      let connectionProbability = 0.1 + (p * 0.9);

      // Boost connections when hovering a tier
      if (hoverColorRef.current) {
        maxDist *= 1.3;
        connectionProbability = Math.min(1, connectionProbability * 1.5);
      }

      // Overdrive mode (Final CTA)
      if (overdriveRef.current) {
        maxDist *= 1.8;
        connectionProbability = 1.0;
      }

      for (let i = 0; i < nodes.length; i++) {
        for (let j = i + 1; j < nodes.length; j++) {
          const dx = nodes[i].x - nodes[j].x;
          const dy = nodes[i].y - nodes[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < maxDist) {
            // Only draw some connections based on probability and if nodes are visible
            if ((nodes[i].x + nodes[j].x) % 1 < connectionProbability) {
              const alpha = (1 - dist / maxDist) * Math.min(nodes[i].baseAlpha, nodes[j].baseAlpha) * 0.5;
              if (alpha > 0.02) {
                ctx.beginPath();
                ctx.moveTo(nodes[i].x, nodes[i].y);
                
                // Subtle curve logic
                if (mx !== -1000 && my !== -1000) {
                  const midX = (nodes[i].x + nodes[j].x) / 2;
                  const midY = (nodes[i].y + nodes[j].y) / 2;
                  const mDx = mx - midX;
                  const mDy = my - midY;
                  const mDist = Math.sqrt(mDx * mDx + mDy * mDy);
                  if (mDist < 200) {
                    const force = (200 - mDist) / 200;
                    ctx.quadraticCurveTo(midX - mDx * force * 0.5, midY - mDy * force * 0.5, nodes[j].x, nodes[j].y);
                  } else {
                    ctx.lineTo(nodes[j].x, nodes[j].y);
                  }
                } else {
                  ctx.lineTo(nodes[j].x, nodes[j].y);
                }

                if (overdriveRef.current) {
                  ctx.strokeStyle = `rgba(217, 70, 239, ${Math.min(alpha * 2, 1)})`;
                  ctx.lineWidth = 1.5;
                } else if (hoverColorRef.current) {
                  ctx.strokeStyle = hoverColorRef.current.replace('1)', `${Math.min(alpha * 1.5, 1)})`);
                  ctx.lineWidth = 1.2;
                } else {
                  ctx.strokeStyle = `rgba(0, 242, 254, ${alpha})`;
                  ctx.lineWidth = 0.8;
                }
                ctx.stroke();
              }
            }
          }
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };
    render();

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    mouseRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    };
  };

  const handleMouseLeave = () => {
    mouseRef.current = { x: -1000, y: -1000 };
  };

  return (
    <div 
      style={{ 
        position: 'fixed', 
        top: 0, left: 0, width: '100vw', height: '100vh', 
        zIndex: -1, 
        pointerEvents: 'auto',
        background: 'var(--bg-primary)',
        overflow: 'hidden'
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <canvas 
        ref={canvasRef} 
        style={{ display: 'block', width: '100%', height: '100%' }}
      />
      {/* Soft glass depth overlays */}
      <div style={{
        position: 'absolute', top: '-20%', left: '-10%', width: '50%', height: '50%',
        background: 'radial-gradient(circle, rgba(79, 172, 254, 0.05) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />
      <div style={{
        position: 'absolute', bottom: '-20%', right: '-10%', width: '50%', height: '50%',
        background: 'radial-gradient(circle, rgba(0, 242, 254, 0.05) 0%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none'
      }} />
    </div>
  );
}
