'use client';
import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function AmbientParticles() {
  const ref = useRef<any>(null);
  const [positions] = React.useState(() => {
    const count = 10000;
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 100;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 100;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return arr;
  });

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta / 10;
      ref.current.rotation.y -= delta / 15;
    }
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial transparent color="#4facfe" size={0.05} sizeAttenuation={true} depthWrite={false} />
    </Points>
  );
}

export default function WorldCanvas() {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: -1, background: 'radial-gradient(circle at center, #0a0a0a 0%, #000000 100%)' }}>
      <Canvas camera={{ position: [0, 0, 5] }}>
        <fog attach="fog" args={['#000', 2, 10]} />
        <ambientLight intensity={0.5} />
        <AmbientParticles />
      </Canvas>
    </div>
  );
}