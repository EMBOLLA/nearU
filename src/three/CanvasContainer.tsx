// src/components/3d/CanvasContainer.tsx
import React, { Suspense, useEffect, useState, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMicrochip, faLeaf } from '@fortawesome/free-solid-svg-icons';
import { cameraCurve, lookAtCurve } from '../config/cameraPath';
import { ProceduralCity } from './CityModel';
import { SceneEffects } from './SceneEffects';

const SceneContent: React.FC = () => {
  // Store smoothed scroll progress mutable reference to prevent React state re-render triggers in R3F useFrame
  const scrollRef = useRef({ current: 0, target: 0 });

  useFrame((state) => {
    const scrollY = window.scrollY;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const targetPercent = maxScroll > 0 ? Math.min(Math.max(scrollY / maxScroll, 0), 1) : 0;

    // Smoothed transition (lerping)
    scrollRef.current.target = targetPercent;
    scrollRef.current.current = THREE.MathUtils.lerp(
      scrollRef.current.current,
      scrollRef.current.target,
      0.06 // smooth factor
    );

    // Get smooth coordinates along curves
    const cameraPos = cameraCurve.getPointAt(scrollRef.current.current);
    const lookAtTarget = lookAtCurve.getPointAt(scrollRef.current.current);

    // Apply smooth tracking
    state.camera.position.copy(cameraPos);
    state.camera.lookAt(lookAtTarget);
  });

  return (
    <>
      <SceneEffects />
      {/* Highlighted building matches step 2 (around scrollPercent 0.45 to 0.75) */}
      <ProceduralCity activeBuildingIndex={2} />
    </>
  );
};

export const CanvasContainer: React.FC = () => {
  const [isLowPerf, setIsLowPerf] = useState(false);
  const [showStatusText, setShowStatusText] = useState(false);
  const [isMobileDevice, setIsMobileDevice] = useState(false);

  useEffect(() => {
    // Detect mobile devices or low WebGL capabilities
    const checkDevice = () => {
      const isMobile = /iPhone|iPad|iPod|Android|webOS|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
      setIsMobileDevice(isMobile);

      // Check for WebGL presence
      try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) {
          setIsLowPerf(true);
        }
      } catch (e: unknown) {
        setIsLowPerf(true);
        console.error('WebGL not supported:', e);
      }

      // Automatically fallback on mobile to prioritize fluid touch scrolling and battery life
      if (isMobile) {
        setIsLowPerf(true);
      }
    };

    checkDevice();
  }, []);

  const togglePerformanceMode = () => {
    setIsLowPerf(prev => !prev);
    setShowStatusText(true);
    setTimeout(() => {
      setShowStatusText(false);
    }, 3000);
  };

  return (
    <div id="nearu-render-viewport" className="fixed inset-0 -z-10 bg-slate-950 select-none overflow-hidden">
      {/* 2D Fallback: Fluid Glowing CSS Mesh Gradient */}
      {isLowPerf ? (
        <div className="absolute inset-0 bg-slate-950 overflow-hidden">
          {/* Animated Ambient Orbs */}
          <div className="absolute top-[-10%] left-[-10%] w-[60vw] h-[60vw] bg-teal-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-cyan-500/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '12s' }} />
          <div className="absolute top-[40%] left-[30%] w-[40vw] h-[40vw] bg-fuchsia-500/5 rounded-full blur-[140px]" />
          
          {/* Futuristic grid overlay */}
          <div 
            className="absolute inset-0 opacity-15"
            style={{
              backgroundImage: 'linear-gradient(to right, #14b8a6 1px, transparent 1px), linear-gradient(to bottom, #14b8a6 1px, transparent 1px)',
              backgroundSize: '40px 40px'
            }}
          />
        </div>
      ) : (
        /* Real-Time immersive R3F Canvas Container */
        <Canvas 
          shadows 
          camera={{ fov: 42, near: 0.1, far: 120 }}
          gl={{ 
            antialias: true, 
            powerPreference: 'high-performance',
            alpha: false,
            stencil: false,
            depth: true
          }}
        >
          {/* Starry deep night background fog */}
          <color attach="background" args={['#020617']} />
          <fog attach="fog" args={['#020617', 15, 65]} />
          
          <Suspense fallback={null}>
            <SceneContent />
          </Suspense>
        </Canvas>
      )}

      {/* Floating Interactive HUD Performance Toggle */}
      <div className="absolute bottom-6 left-6 z-50 flex flex-col gap-2">
        <button
          id="btn-perf-toggle"
          onClick={togglePerformanceMode}
          className="flex items-center gap-2.5 px-4 py-2.5 bg-slate-900/80 backdrop-blur-md border border-white/10 hover:border-teal-500/50 rounded-full text-xs text-slate-300 hover:text-white transition-all cursor-pointer shadow-lg active:scale-95 animate-fade-in"
          title="Basculez entre le moteur 3D interactif et le mode dégradé fluide de performance éco."
        >
          {isLowPerf ? (
            <>
              <FontAwesomeIcon icon={faMicrochip} className="text-sm text-teal-400" />
              <span>Activer le Mode 3D Immersif</span>
            </>
          ) : (
            <>
              <FontAwesomeIcon icon={faLeaf} className="text-sm text-emerald-400" />
              <span>Désactiver la 3D (Éco-Énergie)</span>
            </>
          )}
        </button>

        {showStatusText && (
          <div className="pl-3 text-[10px] text-teal-400 font-mono tracking-wider transition-opacity duration-500">
            {isLowPerf 
              ? '▶ MOTEUR 2D FLUIDE ACTIF (' + (isMobileDevice ? 'Mobile détecté' : 'Économie batterie') + ')' 
              : '▶ MOTEUR TRIDIMENSIONNEL RETINA @60FPS IMPLÉMENTÉ'
            }
          </div>
        )}
      </div>

      {/* Subtle NearU decorative bottom watermark */}
      <div className="absolute top-6 left-6 z-50 flex items-center gap-2">
        <div className="w-2.5 h-2.5 rounded-full bg-teal-500 animate-ping" />
        <span className="text-[10px] text-slate-400 tracking-widest uppercase font-mono font-bold">NEARU CORE CONNECT v2.1</span>
      </div>
    </div>
  );
};
