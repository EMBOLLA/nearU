// src/components/3d/SceneEffects.tsx
import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export const SceneEffects: React.FC = () => {
  const particlesRef = useRef<THREE.Points>(null);
  const directionalLightRef = useRef<THREE.DirectionalLight>(null);

  // Generate lightweight floating digital light particles representing proximity flows in nearU
  const particleCount = 280;
  const [positions, speeds] = React.useMemo(() => {
    const coords = new Float32Array(particleCount * 3);
    const velocities = new Float32Array(particleCount);
    for (let i = 0; i < particleCount; i++) {
      // Scattered through active city workspace
      coords[i * 3] = (Math.random() - 0.5) * 45;
      coords[i * 3 + 1] = Math.random() * 20;
      coords[i * 3 + 2] = (Math.random() - 0.5) * 45;
      
      velocities[i] = 0.05 + Math.random() * 0.08;
    }
    return [coords, velocities];
  }, [particleCount]);

  useFrame((state) => {
    // Elegant particle floating loops
    if (particlesRef.current) {
      const geo = particlesRef.current.geometry;
      const posAttr = geo.attributes.position;
      const count = posAttr.count;

      for (let i = 0; i < count; i++) {
        let y = posAttr.getY(i);
        // drift up
        y += speeds[i] * 0.35;
        if (y > 22) {
          y = 0; // wrap back down
        }
        posAttr.setY(i, y);

        // subtle horizontal drift using time
        const x = posAttr.getX(i);
        posAttr.setX(i, x + Math.sin(state.clock.getElapsedTime() * 0.5 + i) * 0.005);
      }
      posAttr.needsUpdate = true;
    }

    // Dynamic camera lighting tracking
    if (directionalLightRef.current && state.camera) {
      // align key directional shadows to look crisp relative to camera projection
      directionalLightRef.current.position.set(
        state.camera.position.x + 10,
        state.camera.position.y + 15,
        state.camera.position.z + 10
      );
    }
  });

  return (
    <>
      {/* Soft overall darkness of a glowing cybernetic night scene */}
      <ambientLight intensity={0.4} />

      {/* Main direction light with realistic soft shadow mapping */}
      <directionalLight
        ref={directionalLightRef}
        intensity={2.0}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-far={60}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Luminous teal brand-accented secondary spotlights */}
      <pointLight 
        position={[0, 4, 0]} 
        intensity={4} 
        distance={25} 
        color="#14B8A6" 
      />
      
      <pointLight 
        position={[-1.8, 6, 2]} 
        intensity={8} 
        distance={15} 
        color="#14B8A6" 
        decay={1.5}
      />

      <pointLight 
        position={[10, 8, -5]} 
        intensity={3} 
        distance={20} 
        color="#06b6d4" 
      />

      {/* Soft warm contrast light representing residential spots */}
      <spotLight
        position={[15, 20, 15]}
        angle={0.6}
        penumbra={0.5}
        intensity={2}
        color="#f43f5e"
      />

      {/* Connection Streams/Particles representing users searching or matching near each other */}
      <points ref={particlesRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[positions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          size={0.16}
          color="#14B8A6"
          transparent
          opacity={0.75}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </>
  );
};
