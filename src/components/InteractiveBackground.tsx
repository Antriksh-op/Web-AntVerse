'use client';

import React, { useEffect, useRef } from 'react';

export default function InteractiveBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !containerRef.current) return;

    // Inject global CSS to force canvas inside container to be full-screen
    const styleTag = document.createElement('style');
    styleTag.id = 'fluid-bg-style';
    styleTag.textContent = `
      #fluid-bg canvas {
        position: fixed !important;
        top: 0 !important;
        left: 0 !important;
        width: 100vw !important;
        height: 100vh !important;
        display: block !important;
      }
    `;
    document.head.appendChild(styleTag);

    let fluidInstance: any;

    import('webgl-fluid-enhanced').then((module) => {
      const WebGLFluidEnhanced = module.default;

      if (containerRef.current) {
        fluidInstance = new WebGLFluidEnhanced(containerRef.current);

        fluidInstance.setConfig({
          simResolution: 128,
          dyeResolution: 1024,
          captureResolution: 512,
          densityDissipation: 1,
          velocityDissipation: 0.2,
          pressure: 0.8,
          pressureIterations: 20,
          curl: 30,
          splatRadius: 0.25,
          splatForce: 6000,
          shading: true,
          colorful: true,
          colorUpdateSpeed: 10,
          hover: true,
          backgroundColor: '#0a0a0a',
          transparent: false,
          brightness: 0.5,
          bloom: true,
          bloomIterations: 8,
          bloomResolution: 256,
          bloomIntensity: 0.8,
          bloomThreshold: 0.6,
          bloomSoftKnee: 0.7,
          sunrays: true,
          sunraysResolution: 196,
          sunraysWeight: 1.0,
        });

        fluidInstance.start();
      }
    }).catch(err => console.error('Fluid sim failed to load:', err));

    return () => {
      if (fluidInstance && typeof fluidInstance.stop === 'function') {
        fluidInstance.stop();
      }
      const tag = document.getElementById('fluid-bg-style');
      if (tag) tag.remove();
    };
  }, []);

  return (
    <div
      id="fluid-bg"
      ref={containerRef}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: -1,
        width: '100vw',
        height: '100vh',
        overflow: 'hidden',
      }}
    />
  );
}
