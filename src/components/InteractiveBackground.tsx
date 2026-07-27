'use client';

import React from 'react';
import { useFluidSimulation } from 'react-webgl-fluid';

export default function InteractiveBackground() {
  const { canvasRef } = useFluidSimulation({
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
    colorPalette: ['#00f0ff', '#b534fa', '#8a2be2', '#00e5ff'],
    hover: true,
    backgroundColor: '#000000',
    transparent: true, // Make it transparent so we can see if it's the black background hiding things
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

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0, // 0 so it sits on top of the root background, but behind hero (which is 10)
        overflow: 'hidden',
        pointerEvents: 'none', // Allow clicks to pass through to the page
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          width: '100vw',
          height: '100vh',
          display: 'block',
          pointerEvents: 'auto', // The canvas itself needs pointer events to detect hover
        }}
      />
    </div>
  );
}
