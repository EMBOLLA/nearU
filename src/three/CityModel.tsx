import React, { useMemo, useRef } from 'react';
import { useGLTF } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const MODEL_URL = '/models/city.glb';
const BRAND_TEAL = '#14B8A6';
const CORE_DARK = '#0f172a';
const NEON_BLUE = '#06b6d4';
const ACCENT_PINK = '#f43f5e';

// Subcomponent: Procedural City in case GLTF model is not present or we want a fallback
export const ProceduralCity: React.FC<{ activeBuildingIndex?: number }> = ({ activeBuildingIndex = 2 }) => {
  const buildingCount = 55;
  const gridRange = 36;
  const buildings = useMemo(() => {
    const list = [];
    const random = (seed: number) => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    let seed = 42;
    for (let i = 0; i < buildingCount; i++) {
      const r1 = random(seed++);
      const r2 = random(seed++);
      const r3 = random(seed++);

      // Grid placement
      const x = (r1 * gridRange) - (gridRange / 2);
      const z = (r2 * gridRange) - (gridRange / 2);

      // Keep center somewhat clear so we can see look-at targets
      if (Math.abs(x) < 2 && Math.abs(z) < 2) continue;

      // Special highlighted nearU apartment building at [-1.8, 0, 0] for Mockup step
      const isTarget = i === activeBuildingIndex;
      const bX = isTarget ? -1.8 : x;
      const bZ = isTarget ? 0 : z;

      const width = 1.6 + r3 * 1.4;
      const height = isTarget ? 7 : 4 + r1 * 11;
      const depth = 1.6 + r2 * 1.4;

      list.push({
        id: i,
        position: [bX, height / 2, bZ] as [number, number, number],
        args: [width, height, depth] as [number, number, number],
        isTarget,
        color: isTarget ? BRAND_TEAL : '#1e293b',
        // window patterns
        winRows: Math.floor(height * 1.5),
        winCols: Math.floor(width * 1.5),
        winIntensity: 0.2 + r3 * 0.8,
      });
    }
    return list;
  }, [buildingCount, activeBuildingIndex]);

  return (
    <group>
      {/* City Base / Ground coordinates */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 0]} receiveShadow>
        <planeGeometry args={[100, 100]} />
        <meshStandardMaterial color="#020617" roughness={0.8} metalness={0.9} />
      </mesh>

      {/* Grid Network Lines representing tech & connectivity */}
      <gridHelper args={[100, 50, '#14B8A6', '#1e293b']} position={[0, 0.01, 0]} />

      {/* Buildings list */}
      {buildings.map((b) => (
        <group key={b.id} position={b.position}>
          {/* Main structure block */}
          <mesh castShadow receiveShadow>
            <boxGeometry args={b.args} />
            <meshStandardMaterial 
              color={b.isTarget ? CORE_DARK : b.color}
              roughness={b.isTarget ? 0.1 : 0.4}
              metalness={0.8}
            />
          </mesh>

          {/* Glowing Window grids */}
          <group position={[0, 0, 0]}>
            <BuildingWindows 
              width={b.args[0]} 
              height={b.args[1]} 
              depth={b.args[2]} 
              rows={b.winRows} 
              cols={b.winCols} 
              isTarget={b.isTarget}
              baseIntensity={b.winIntensity}
            />
          </group>

          {/* Glowing neon framing or building-top antenna beacon for the brand */}
          {b.isTarget ? (
            <group>
              {/* Vertical neon stripe to guide user visual mapping */}
              <mesh position={[b.args[0] / 2 + 0.02, 0, b.args[2] / 2 + 0.02]}>
                <boxGeometry args={[0.08, b.args[1], 0.08]} />
                <meshStandardMaterial 
                  color={BRAND_TEAL} 
                  emissive={BRAND_TEAL} 
                  emissiveIntensity={10} 
                  toneMapped={false}
                />
              </mesh>
              <mesh position={[-b.args[0] / 2 - 0.02, 0, -b.args[2] / 2 - 0.02]}>
                <boxGeometry args={[0.08, b.args[1], 0.08]} />
                <meshStandardMaterial 
                  color={BRAND_TEAL} 
                  emissive={BRAND_TEAL} 
                  emissiveIntensity={10} 
                  toneMapped={false}
                />
              </mesh>
              <mesh position={[0, b.args[1] / 2 + 0.5, 0]}>
                <cylinderGeometry args={[0.02, 0.02, 1, 8]} />
                <meshStandardMaterial color={BRAND_TEAL} emissive={BRAND_TEAL} emissiveIntensity={3} />
              </mesh>
              {/* Pulsing Beacon Sphere */}
              <TargetBeacon position={[0, b.args[1] / 2 + 1, 0]} />
            </group>
          ) : (
            // Simple rooftop light for decoration
            <mesh position={[0, b.args[1] / 2 + 0.1, 0]}>
              <boxGeometry args={[b.args[0] * 0.4, 0.2, b.args[2] * 0.4]} />
              <meshStandardMaterial color="#0f172a" />
            </mesh>
          )}
        </group>
      ))}
    </group>
  );
};

// Subcomponent: Target animated beacon indicating matches/activity
const TargetBeacon: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (meshRef.current) {
      const scale = 1 + Math.sin(state.clock.getElapsedTime() * 4) * 0.3;
      meshRef.current.scale.set(scale, scale, scale);
    }
  });

  return (
    <mesh ref={meshRef} position={position}>
      <sphereGeometry args={[0.25, 16, 16]} />
      <meshStandardMaterial 
        color={BRAND_TEAL} 
        emissive={BRAND_TEAL} 
        emissiveIntensity={8} 
        toneMapped={false} 
      />
    </mesh>
  );
};

// Subcomponent: Windows details for building faces
interface WindowsProps {
  width: number;
  height: number;
  depth: number;
  rows: number;
  cols: number;
  isTarget: boolean;
  baseIntensity: number;
}

const BuildingWindows: React.FC<WindowsProps> = ({ width, height, depth, rows, cols, isTarget, baseIntensity }) => {
  const points = useMemo(() => {
    const list: Array<{ pos: [number, number, number]; scale: [number, number, number]} > = [];
    const rowGap = height / (rows + 1);
    const colGap = width / (cols + 1);
    
    // Front and back faces windows
    for (let r = 1; r <= rows; r++) {
      for (let c = 1; c <= cols; c++) {
        // Only light some windows to keep it organic
        if (Math.sin(r * 12.5 + c * 3.7) > -0.2) {
          const y = -height / 2 + r * rowGap;
          const x = -width / 2 + c * colGap;
          
          // Front face
          list.push({
            pos: [x, y, depth / 2 + 0.01],
            scale: [0.12, 0.12, 0.02],
          });
          // Back face
          list.push({
            pos: [x, y, -depth / 2 - 0.01],
            scale: [0.12, 0.12, 0.02],
          });
        }
      }
    }
    return list;
  }, [width, height, depth, rows, cols]);

  const activeColor = isTarget ? BRAND_TEAL : NEON_BLUE;
  const activeIntensity = isTarget ? 6 : 1.5 * baseIntensity;

  return (
    <group>
      {points.map((p, idx) => (
        <mesh key={idx} position={p.pos} scale={p.scale}>
          <boxGeometry />
          <meshStandardMaterial 
            color={activeColor} 
            emissive={activeColor} 
            emissiveIntensity={activeIntensity}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
};

// GLTF Loader Component implementing Traverse logic
export const GLTFCityModel: React.FC = () => {
  // We use useGLTF inside a standard suspense wrapper
  const { scene } = useGLTF(MODEL_URL);

  const processedScene = useMemo(() => {
    scene.traverse((obj: THREE.Mesh<THREE.BufferGeometry<THREE.NormalBufferAttributes, THREE.BufferGeometryEventMap>, THREE.Material<THREE.MaterialEventMap> | THREE.Material<THREE.MaterialEventMap>[], THREE.Object3DEventMap>) => {
      if ((obj as THREE.Mesh).isMesh) {
        const mesh = obj as THREE.Mesh;
        
        // Apply shadows and frustum culling
        mesh.castShadow = true;
        mesh.receiveShadow = true;
        mesh.frustumCulled = true;

        // Apply brand teal glowing materials dynamic mapping
        if (/light|window|neon|teal|public/i.test(mesh.name)) {
          mesh.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color(BRAND_TEAL),
            emissive: new THREE.Color(BRAND_TEAL),
            emissiveIntensity: 3,
            toneMapped: false
          });
        } else if (/road|highway/i.test(mesh.name)) {
          mesh.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#334155'),
            roughness: 0.9,
          });
        } else if (/building/i.test(mesh.name)) {
          mesh.material = new THREE.MeshStandardMaterial({
            color: new THREE.Color('#1e293b'),
            roughness: 0.5,
            metalness: 0.7,
          });
        }
      }
    });
    return scene;
  }, [scene]);

  return <primitive object={processedScene} />;
};

// Main CityModel component grouping both GLTF loader and robust procedural fallback
export const CityModel: React.FC = () => {
  const [loadError, setLoadError] = React.useState(false);

  // We perform a safe test check or fallback directly to procedural city for standard loading,
  // while keeping support for the /models/city.glb URL in case the file is provided.
  return (
    <group>
      {loadError ? (
        <ProceduralCity />
      ) : (
        // Test loaded state, if fails catch or render building city
        <React.Suspense fallback={<ProceduralCity />}>
          <GLTFTryContainer onError={() => setLoadError(true)} />
        </React.Suspense>
      )}
    </group>
  );
};

// Helper component that catches load errors and notifies parent
const GLTFTryContainer: React.FC<{ onError: () => void }> = ({ onError }) => {
  try {
    return <GLTFCityModel />;
  } catch (err) {
    React.useEffect(() => {
      onError();
    }, [onError]);
    return <ProceduralCity />;
  }
};

// Pre-loading file structure (Drei useGLTF preloads)
try {
  useGLTF.preload(MODEL_URL);
} catch (e) {
  // Suppress download error
}
