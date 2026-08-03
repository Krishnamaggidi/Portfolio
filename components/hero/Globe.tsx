'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Stars, Sphere } from '@react-three/drei';
import * as THREE from 'three';

interface GlobeProps {
  autoRotate?: boolean;
}

function EarthGlobe({ autoRotate = true }: GlobeProps) {
  const groupRef = useRef<THREE.Group>(null);
  const earthRef = useRef<THREE.Mesh>(null);
  const cloudsRef = useRef<THREE.Mesh>(null);

  // Create canvas textures for Earth
  const earthTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    // Ocean blue
    ctx.fillStyle = '#1a4d7a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Continents (simplified landmass pattern)
    ctx.fillStyle = '#2d5a2d';

    // North America
    ctx.fillRect(100, 300, 200, 150);

    // South America
    ctx.fillRect(200, 550, 100, 150);

    // Europe & Africa
    ctx.fillRect(700, 250, 200, 300);

    // Asia
    ctx.fillRect(950, 200, 300, 250);

    // Australia
    ctx.fillRect(1150, 600, 100, 100);

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }, []);

  // Cloud texture
  const cloudTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 2048;
    canvas.height = 1024;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = 'rgba(255, 255, 255, 0)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Simple cloud pattern
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    for (let i = 0; i < 50; i++) {
      const x = Math.random() * canvas.width;
      const y = Math.random() * canvas.height;
      const size = Math.random() * 100 + 50;
      ctx.beginPath();
      ctx.arc(x, y, size, 0, Math.PI * 2);
      ctx.fill();
    }

    const texture = new THREE.CanvasTexture(canvas);
    texture.magFilter = THREE.LinearFilter;
    texture.minFilter = THREE.LinearFilter;
    return texture;
  }, []);

  useFrame(() => {
    if (autoRotate && groupRef.current) {
      groupRef.current.rotation.y += 0.0002;
    }
    if (cloudsRef.current) {
      cloudsRef.current.rotation.y += 0.0003;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Earth */}
      <mesh ref={earthRef}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          map={earthTexture}
          emissive={0x112244}
          emissiveIntensity={0.3}
        />
      </mesh>

      {/* Clouds */}
      <mesh ref={cloudsRef} scale={1.01}>
        <sphereGeometry args={[1, 64, 64]} />
        <meshPhongMaterial
          map={cloudTexture}
          transparent
          opacity={0.6}
        />
      </mesh>

      {/* Atmosphere glow */}
      <mesh scale={1.15}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={0x4da6ff}
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Atmosphere glow layer 2 */}
      <mesh scale={1.1}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial
          color={0x00ccff}
          transparent
          opacity={0.1}
        />
      </mesh>

      {/* Orbiting satellites */}
      <OrbitingSatellites />

      {/* Network arcs and packet flow */}
      <NetworkArcs />
    </group>
  );
}

function OrbitingSatellites() {
  const satellitesRef = useRef<THREE.Group>(null);

  const satellites = useMemo(
    () => [
      { name: 'AWS', angle: 0, speed: 0.0005, radius: 1.8, color: 0xff9900 },
      { name: 'Azure', angle: Math.PI / 3, speed: 0.0006, radius: 2.2, color: 0x0078d4 },
      { name: 'GCP', angle: (Math.PI * 2) / 3, speed: 0.0004, radius: 1.6, color: 0xea4335 },
      { name: 'Kubernetes', angle: Math.PI, speed: 0.0007, radius: 2.4, color: 0x326ce5 },
      { name: 'Docker', angle: (Math.PI * 4) / 3, speed: 0.0005, radius: 1.9, color: 0x2496ed },
      { name: 'Terraform', angle: (Math.PI * 5) / 3, speed: 0.0006, radius: 2.1, color: 0x7b42bc },
    ],
    []
  );

  useFrame(() => {
    if (satellitesRef.current) {
      satellites.forEach((sat, index) => {
        const satellite = satellitesRef.current?.children[index];
        if (satellite) {
          sat.angle += sat.speed;
          satellite.position.x = Math.cos(sat.angle) * sat.radius;
          satellite.position.z = Math.sin(sat.angle) * sat.radius;
        }
      });
    }
  });

  return (
    <group ref={satellitesRef}>
      {satellites.map((sat, index) => (
        <group
          key={sat.name}
          position={[
            Math.cos(sat.angle) * sat.radius,
            0,
            Math.sin(sat.angle) * sat.radius,
          ]}
        >
          {/* Satellite sphere */}
          <mesh>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshStandardMaterial color={sat.color} emissive={sat.color} emissiveIntensity={0.5} />
          </mesh>

          {/* Glow */}
          <mesh scale={1.5}>
            <sphereGeometry args={[0.08, 16, 16]} />
            <meshBasicMaterial color={sat.color} transparent opacity={0.3} />
          </mesh>

          {/* Orbit ring */}
          <lineSegments>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[
                  new Float32Array(
                    Array.from({ length: 64 }, (_, i) => [
                      Math.cos((i / 64) * Math.PI * 2) * sat.radius,
                      0,
                      Math.sin((i / 64) * Math.PI * 2) * sat.radius,
                    ]).flat()
                  ),
                  3,
                ]}
              />
            </bufferGeometry>
            <lineBasicMaterial color={sat.color} transparent opacity={0.2} linewidth={1} />
          </lineSegments>
        </group>
      ))}
    </group>
  );
}

interface ArcDefinition {
  id: string;
  start: { angle: number; radius: number };
  end: { angle: number; radius: number };
  color: number;
  speed: number;
}

interface ArcState {
  progress: number;
  speed: number;
  start: ArcDefinition['start'];
  end: ArcDefinition['end'];
  mesh: THREE.Mesh | null;
}

function NetworkArcs() {
  // Map of packet meshes keyed by arc id, populated via callback refs.
  const packetMeshes = useRef<Map<string, THREE.Mesh | null>>(new Map());

  const arcs: ArcDefinition[] = useMemo(
    () => [
      {
        id: 'arc1',
        start: { angle: 0, radius: 1.8 },
        end: { angle: Math.PI / 3, radius: 2.2 },
        color: 0x00ff00,
        speed: 0.01,
      },
      {
        id: 'arc2',
        start: { angle: Math.PI / 3, radius: 2.2 },
        end: { angle: (Math.PI * 2) / 3, radius: 1.6 },
        color: 0x0088ff,
        speed: 0.012,
      },
      {
        id: 'arc3',
        start: { angle: Math.PI, radius: 2.4 },
        end: { angle: (Math.PI * 5) / 3, radius: 2.1 },
        color: 0xff00ff,
        speed: 0.009,
      },
    ],
    []
  );

  // Mutable per-arc animation state (progress + start/end). Avoids recreating
  // objects each frame and keeps the mesh reference out of the closure entirely.
  const arcStates = useRef<Map<string, ArcState>>(
    new Map(
      arcs.map((arc) => [
        arc.id,
        {
          progress: 0,
          speed: arc.speed,
          start: arc.start,
          end: arc.end,
          mesh: null,
        },
      ])
    )
  );

  useFrame(() => {
    arcStates.current.forEach((state, id) => {
      const mesh = packetMeshes.current.get(id);
      if (!mesh) return;

      state.progress += state.speed;
      if (state.progress > 1) {
        state.progress = 0;
      }

      const t = state.progress;
      const { start, end } = state;

      // Quadratic bezier through the midpoint for an arc that bows upward.
      const x =
        Math.pow(1 - t, 2) * Math.cos(start.angle) * start.radius +
        2 * (1 - t) * t * 0 +
        Math.pow(t, 2) * Math.cos(end.angle) * end.radius;

      const z =
        Math.pow(1 - t, 2) * Math.sin(start.angle) * start.radius +
        2 * (1 - t) * t * 0.5 +
        Math.pow(t, 2) * Math.sin(end.angle) * end.radius;

      const y = Math.sin(t * Math.PI) * 0.3;

      mesh.position.set(x, y, z);
    });
  });

  const buildArcPositions = (arc: ArcDefinition) => {
    return Array.from({ length: 50 }, (_, i) => {
      const t = i / 50;
      const start = arc.start;
      const end = arc.end;

      const x =
        Math.pow(1 - t, 2) * Math.cos(start.angle) * start.radius +
        2 * (1 - t) * t * 0 +
        Math.pow(t, 2) * Math.cos(end.angle) * end.radius;

      const z =
        Math.pow(1 - t, 2) * Math.sin(start.angle) * start.radius +
        2 * (1 - t) * t * 0.5 +
        Math.pow(t, 2) * Math.sin(end.angle) * end.radius;

      const y = Math.sin(t * Math.PI) * 0.3;

      return [x, y, z];
    }).flat();
  };

  return (
    <group>
      {arcs.map((arc) => (
        <group key={arc.id}>
          {/* Arc line */}
          <line>
            <bufferGeometry>
              <bufferAttribute
                attach="attributes-position"
                args={[new Float32Array(buildArcPositions(arc)), 3]}
              />
            </bufferGeometry>
            <lineBasicMaterial color={arc.color} transparent opacity={0.6} linewidth={2} />
          </line>

          {/* Animated packet */}
          <mesh
            ref={(mesh) => {
              packetMeshes.current.set(arc.id, mesh);
            }}
          >
            <sphereGeometry args={[0.04, 8, 8]} />
            <meshStandardMaterial color={arc.color} emissive={arc.color} emissiveIntensity={1} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

export function Globe() {
  return (
    <div className="w-full h-full">
      <Canvas
        camera={{ position: [0, 0, 2.5], fov: 75 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: 'transparent' }}
      >
        {/* Lighting */}
        <ambientLight intensity={0.6} />
        <pointLight position={[10, 10, 5]} intensity={1} />
        <pointLight position={[-10, -10, 5]} intensity={0.5} color={0x0088ff} />

        {/* Stars background */}
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={0.1} />

        {/* Earth */}
        <EarthGlobe autoRotate={true} />

        {/* Controls */}
        <OrbitControls
          enableZoom={true}
          enablePan={true}
          enableRotate={true}
          autoRotate={false}
          minDistance={1.5}
          maxDistance={4}
        />

        {/* Post-processing would go here for bloom effect */}
      </Canvas>
    </div>
  );
}