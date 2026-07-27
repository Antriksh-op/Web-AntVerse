'use client';

import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    // Only run on client
    if (typeof window === 'undefined' || !canvasRef.current) return;

    let fluidInstance: any;

    // Dynamically import webgl-fluid to avoid SSR issues
    import('webgl-fluid').then((module) => {
      const fluid = module.default;
      
      if (canvasRef.current) {
        fluidInstance = fluid(canvasRef.current, {
          IMMEDIATE: true, // Trigger immediately on mouse move
          TRIGGER: 'hover', // Can be 'hover' or 'click'
          SIM_RESOLUTION: 128,
          DYE_RESOLUTION: 1024,
          CAPTURE_RESOLUTION: 512,
          DENSITY_DISSIPATION: 1,
          VELOCITY_DISSIPATION: 0.2,
          PRESSURE: 0.8,
          PRESSURE_ITERATIONS: 20,
          CURL: 30,
          SPLAT_RADIUS: 0.25,
          SPLAT_FORCE: 6000,
          SHADING: true,
          COLORFUL: true,
          COLOR_UPDATE_SPEED: 10,
          PAUSED: false,
          BACK_COLOR: { r: 10, g: 10, b: 10 }, // Very dark grey, almost black, matches AntVerse theme
          TRANSPARENT: false,
          BLOOM: true,
          BLOOM_ITERATIONS: 8,
          BLOOM_RESOLUTION: 256,
          BLOOM_INTENSITY: 0.8,
          BLOOM_THRESHOLD: 0.6,
          BLOOM_SOFT_KNEE: 0.7,
          SUNRAYS: true,
          SUNRAYS_RESOLUTION: 196,
          SUNRAYS_WEIGHT: 1.0,
        });
      }
    });

    return () => {
      // Clean up the canvas if the component unmounts
      if (fluidInstance && typeof fluidInstance.destroy === 'function') {
        fluidInstance.destroy();
      }
    };
  }, []);

  return (
    <div style={{
      position: 'fixed',
      inset: 0,
      zIndex: -1, // Behind everything
      overflow: 'hidden',
    }}>
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100vw', 
          height: '100vh', 
          display: 'block'
        }} 
      />
    </div>
  );
}
