'use client';

import { useCallback, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Html, OrbitControls, Stars } from '@react-three/drei';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { PROVIDERS, REGIONS, type CloudProvider, type CloudRegion } from '@/data/cloudRegions';
import { cn } from '@/lib/utils';

/* ────────────────────────────────────────────────────────
 * Constants
 * ──────────────────────────────────────────────────────── */
const EARTH_R = 2.5;
const MARKER_R = 0.04;
const ARC_SEGMENTS = 64;

function latLonToVec3(lat: number, lon: number, r: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lon + 180) * (Math.PI / 180);
  return new THREE.Vector3(
    -(r * Math.sin(phi) * Math.cos(theta)),
    r * Math.cos(phi),
    r * Math.sin(phi) * Math.sin(theta),
  );
}

function makeArcPoints(a: THREE.Vector3, b: THREE.Vector3): THREE.Vector3[] {
  const mid = a.clone().add(b).multiplyScalar(0.5);
  const dist = a.distanceTo(b);
  const elevation = 1 + dist * 0.18;
  mid.normalize().multiplyScalar(EARTH_R * elevation);
  const curve = new THREE.QuadraticBezierCurve3(a, mid, b);
  return curve.getPoints(ARC_SEGMENTS);
}

/* ────────────────────────────────────────────────────────
 * Pre-compute geometry
 * ──────────────────────────────────────────────────────── */
interface PrecomputedArc {
  id: string;
  provider: CloudProvider;
  points: THREE.Vector3[];
  from: string;
  to: string;
}

const ALL_MARKERS = REGIONS.map((r) => ({
  region: r,
  pos: latLonToVec3(r.lat, r.lon, EARTH_R),
}));

const ALL_ARCS: PrecomputedArc[] = (() => {
  const arcs: PrecomputedArc[] = [];
  for (const provider of ['aws', 'gcp', 'azure'] as CloudProvider[]) {
    const pRegions = REGIONS.filter((r) => r.provider === provider);
    for (let i = 0; i < pRegions.length - 1; i++) {
      const a = latLonToVec3(pRegions[i].lat, pRegions[i].lon, EARTH_R);
      const b = latLonToVec3(pRegions[i + 1].lat, pRegions[i + 1].lon, EARTH_R);
      arcs.push({
        id: `${provider}-${i}`,
        provider,
        points: makeArcPoints(a, b),
        from: pRegions[i].code,
        to: pRegions[i + 1].code,
      });
    }
  }
  return arcs;
})();

const PROVIDER_HEX: Record<CloudProvider, number> = {
  aws: 0xff9900,
  gcp: 0x4285f4,
  azure: 0x00bcf2,
};

const PROVIDER_COLOR: Record<CloudProvider, string> = {
  aws: '#FF9900',
  gcp: '#4285F4',
  azure: '#00BCF2',
};

/* ────────────────────────────────────────────────────────
 * 3D: Earth with procedural texture
 * ──────────────────────────────────────────────────────── */
function Earth() {
  const texture = useMemo(() => {
    const c = document.createElement('canvas');
    c.width = 2048;
    c.height = 1024;
    const ctx = c.getContext('2d')!;
    // Ocean
    const grad = ctx.createLinearGradient(0, 0, 0, 1024);
    grad.addColorStop(0, '#0c1929');
    grad.addColorStop(0.5, '#0f2035');
    grad.addColorStop(1, '#0c1929');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 2048, 1024);
    // Grid lines
    ctx.strokeStyle = 'rgba(100,160,255,0.06)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 36; i++) {
      const x = (i / 36) * 2048;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 1024);
      ctx.stroke();
    }
    for (let i = 0; i < 18; i++) {
      const y = (i / 18) * 1024;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(2048, y);
      ctx.stroke();
    }
    // Simplified continents as soft green patches
    ctx.fillStyle = 'rgba(30,80,50,0.35)';
    const continents = [
      [150, 250, 280, 160],   // N America
      [230, 530, 90, 130],    // S America
      [660, 260, 140, 130],   // Europe
      [680, 380, 160, 200],   // Africa
      [850, 200, 320, 250],   // Asia
      [1150, 580, 100, 80],   // Australia
    ] as const;
    for (const [x, y, w, h] of continents) {
      ctx.beginPath();
      ctx.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);

  return (
    <mesh>
      <sphereGeometry args={[EARTH_R, 64, 64]} />
      <meshPhongMaterial map={texture} emissive={0x071020} emissiveIntensity={0.25} />
    </mesh>
  );
}

/* ────────────────────────────────────────────────────────
 * 3D: Atmosphere
 * ──────────────────────────────────────────────────────── */
function Atmosphere() {
  return (
    <>
      <mesh scale={1.08}>
        <sphereGeometry args={[EARTH_R, 48, 48]} />
        <meshBasicMaterial color={0x3b82f6} transparent opacity={0.04} />
      </mesh>
      <mesh scale={1.15}>
        <sphereGeometry args={[EARTH_R, 32, 32]} />
        <meshBasicMaterial color={0x60a5fa} transparent opacity={0.025} side={THREE.BackSide} />
      </mesh>
    </>
  );
}

/* ────────────────────────────────────────────────────────
 * 3D: Region marker
 * ──────────────────────────────────────────────────────── */
interface MarkerProps {
  region: CloudRegion;
  position: THREE.Vector3;
  visible: boolean;
  onHover: (data: CloudRegion | null, x: number, y: number) => void;
  onSelect: (data: CloudRegion) => void;
}

function Marker({ region, position, visible, onHover, onSelect }: MarkerProps) {
  const meshRef = useRef<THREE.Mesh>(null!);
  const color = PROVIDER_HEX[region.provider];

  useFrame(({ clock }) => {
    if (!meshRef.current) return;
    const pulse = 1 + Math.sin(clock.getElapsedTime() * 2 + position.x * 10) * 0.25;
    meshRef.current.scale.setScalar(visible ? pulse : 0);
  });

  if (!visible) return null;

  return (
    <group>
      {/* Glow ring */}
      <mesh position={position} scale={2.5}>
        <sphereGeometry args={[MARKER_R, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.12} />
      </mesh>
      {/* Core marker */}
      <mesh
        ref={meshRef}
        position={position}
        onPointerOver={(e) => {
          e.stopPropagation();
          (e.target as HTMLElement).style.cursor = 'pointer';
          onHover(region, e.clientX, e.clientY);
        }}
        onPointerOut={(e) => {
          e.stopPropagation();
          (e.target as HTMLElement).style.cursor = 'auto';
          onHover(null, 0, 0);
        }}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(region);
        }}
      >
        <sphereGeometry args={[MARKER_R, 16, 16]} />
        <meshBasicMaterial color={color} />
      </mesh>
    </group>
  );
}

/* ────────────────────────────────────────────────────────
 * 3D: Arc + animated packet
 * ──────────────────────────────────────────────────────── */
interface ArcProps {
  arc: PrecomputedArc;
  visible: boolean;
  speed: number;
}

function Arc({ arc, visible, speed }: ArcProps) {
  const packetRef = useRef<THREE.Mesh>(null!);
  const color = PROVIDER_HEX[arc.provider];
  const packetProgress = useRef(Math.random());
  const curve = useMemo(
    () => new THREE.CatmullRomCurve3(arc.points.map((p) => p.clone())),
    [arc.points],
  );

  const lineObj = useMemo(() => {
    const geo = new THREE.BufferGeometry().setFromPoints(arc.points);
    const mat = new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.18 });
    return new THREE.Line(geo, mat);
  }, [arc.points, color]);

  useFrame((_, delta) => {
    if (!visible) return;
    packetProgress.current = (packetProgress.current + delta * speed * 0.15) % 1;
    const pos = curve.getPoint(packetProgress.current);
    if (packetRef.current) packetRef.current.position.copy(pos);
  });

  if (!visible) return null;

  return (
    <group>
      <primitive object={lineObj} />
      <mesh ref={packetRef}>
        <sphereGeometry args={[0.02, 8, 8]} />
        <meshBasicMaterial color={color} transparent opacity={0.9} />
      </mesh>
    </group>
  );
}

/* ────────────────────────────────────────────────────────
 * 3D: Globe scene (all 3D content)
 * ──────────────────────────────────────────────────────── */
interface SceneProps {
  filter: CloudProvider | 'all';
  onHover: (data: CloudRegion | null, x: number, y: number) => void;
  onSelect: (data: CloudRegion) => void;
}

function GlobeScene({ filter, onHover, onSelect }: SceneProps) {
  return (
    <>
      <ambientLight intensity={0.4} />
      <pointLight position={[10, 8, 5]} intensity={1} />
      <pointLight position={[-10, -5, 5]} intensity={0.3} color={0x6366f1} />

      <Stars radius={80} depth={60} count={4000} factor={3} saturation={0} fade speed={0.4} />

      <Earth />
      <Atmosphere />

      {ALL_ARCS.map((arc) => {
        const speeds: Record<CloudProvider, number> = { aws: 1.2, gcp: 1, azure: 1.1 };
        return (
          <Arc
            key={arc.id}
            arc={arc}
            visible={filter === 'all' || filter === arc.provider}
            speed={speeds[arc.provider]}
          />
        );
      })}

      {ALL_MARKERS.map((m) => (
        <Marker
          key={m.region.id}
          region={m.region}
          position={m.pos}
          visible={filter === 'all' || filter === m.region.provider}
          onHover={onHover}
          onSelect={onSelect}
        />
      ))}

      <OrbitControls
        enableZoom={true}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        minDistance={4}
        maxDistance={10}
        dampingFactor={0.05}
        enableDamping
      />
    </>
  );
}

/* ────────────────────────────────────────────────────────
 * DOM: Tooltip
 * ──────────────────────────────────────────────────────── */
function Tooltip({ region, x, y }: { region: CloudRegion | null; x: number; y: number }) {
  if (!region) return null;
  const provider = PROVIDERS.find((p) => p.id === region.provider)!;
  return (
    <div
      className="pointer-events-none fixed z-50 -translate-x-1/2 translate-y-4"
      style={{ left: x, top: y }}
    >
      <div className="glass rounded-xl border border-white/15 px-4 py-3 text-sm shadow-2xl shadow-black/50 backdrop-blur-xl">
        <div className="mb-1.5 flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full" style={{ background: PROVIDER_COLOR[region.provider] }} />
          <span className="font-semibold text-foreground">{provider.label}</span>
        </div>
        <div className="space-y-1 text-xs text-muted-foreground">
          <p><span className="font-medium text-foreground">Region:</span> {region.name}</p>
          <p><span className="font-medium text-foreground">Code:</span> {region.code}</p>
          <p><span className="font-medium text-foreground">Availability Zones:</span> {region.availabilityZones}</p>
          <p><span className="font-medium text-foreground">Services:</span> {region.services.slice(0, 4).join(', ')}...</p>
        </div>
      </div>
    </div>
  );
}

/* ────────────────────────────────────────────────────────
 * DOM: Detail panel
 * ──────────────────────────────────────────────────────── */
function DetailPanel({ region, onClose }: { region: CloudRegion | null; onClose: () => void }) {
  if (!region) return null;
  const provider = PROVIDERS.find((p) => p.id === region.provider)!;
  return (
    <AnimatePresence>
      <motion.div
        key={region.id}
        initial={{ opacity: 0, x: 40, scale: 0.97 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        exit={{ opacity: 0, x: 40, scale: 0.97 }}
        transition={{ type: 'spring', stiffness: 300, damping: 28 }}
        className="glass max-h-[80vh] w-full max-w-md overflow-y-auto rounded-2xl border border-white/10 p-6 shadow-2xl shadow-black/60 backdrop-blur-xl"
      >
        <div className="mb-4 flex items-start justify-between">
          <div>
            <div className="mb-1 flex items-center gap-2">
              <span className="h-3 w-3 rounded-full" style={{ background: PROVIDER_COLOR[region.provider] }} />
              <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{provider.label}</span>
            </div>
            <h3 className="text-xl font-bold text-foreground">{region.name}</h3>
            <p className="font-mono text-sm text-muted-foreground">{region.code}</p>
          </div>
          <button onClick={onClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-white/10 hover:text-foreground">✕</button>
        </div>
        <p className="mb-4 text-sm leading-relaxed text-muted-foreground">{region.description}</p>
        <div className="space-y-3">
          {[
            { label: 'Services', value: region.services.join(', ') },
            { label: 'Typical Workloads', value: region.workloads.join(', ') },
            { label: 'Security Capabilities', value: region.securityCapabilities.join(', ') },
            { label: 'Certifications', value: region.certifications.join(', ') },
          ].map((item) => (
            <div key={item.label}>
              <p className="mb-0.5 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{item.label}</p>
              <p className="text-sm text-foreground/80">{item.value}</p>
            </div>
          ))}
          <div className="rounded-lg bg-white/5 p-3">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Availability Zones</p>
            <p className="mt-1 text-2xl font-bold" style={{ color: PROVIDER_COLOR[region.provider] }}>{region.availabilityZones}</p>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

/* ────────────────────────────────────────────────────────
 * DOM: Legend + filter
 * ──────────────────────────────────────────────────────── */
function Legend({ filter, setFilter }: { filter: CloudProvider | 'all'; setFilter: (f: CloudProvider | 'all') => void }) {
  const items: { id: CloudProvider | 'all'; label: string; color: string }[] = [
    { id: 'all', label: 'Show All', color: '#ffffff' },
    { id: 'aws', label: 'AWS', color: '#FF9900' },
    { id: 'gcp', label: 'Google Cloud', color: '#4285F4' },
    { id: 'azure', label: 'Azure', color: '#00BCF2' },
  ];
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => setFilter(item.id)}
          className={cn(
            'flex items-center gap-2 rounded-lg border px-3 py-1.5 text-xs font-medium transition-all',
            filter === item.id
              ? 'border-white/30 bg-white/10 text-foreground'
              : 'border-white/10 bg-white/5 text-muted-foreground hover:border-white/20 hover:text-foreground',
          )}
        >
          {item.id !== 'all' && <span className="h-2 w-2 rounded-full" style={{ background: item.color }} />}
          {item.label}
        </button>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────
 * DOM: Stats sidebar
 * ──────────────────────────────────────────────────────── */
function StatsPanel() {
  return (
    <div className="space-y-4">
      {PROVIDERS.map((p) => (
        <div key={p.id} className="glass rounded-xl border border-white/10 p-4">
          <div className="mb-3 flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: p.color }} />
            <span className="text-sm font-semibold text-foreground">{p.label}</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div>
              <p className="text-lg font-bold text-foreground">{p.regions}</p>
              <p className="text-[10px] text-muted-foreground">Regions</p>
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{p.availabilityZones}</p>
              <p className="text-[10px] text-muted-foreground">AZs</p>
            </div>
            <div>
              <p className="text-lg font-bold text-foreground">{p.coreServices}</p>
              <p className="text-[10px] text-muted-foreground">Services</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ────────────────────────────────────────────────────────
 * Main component
 * ──────────────────────────────────────────────────────── */
export function MultiCloudGlobe() {
  const [filter, setFilter] = useState<CloudProvider | 'all'>('all');
  const [hovered, setHovered] = useState<{ region: CloudRegion; x: number; y: number } | null>(null);
  const [selected, setSelected] = useState<CloudRegion | null>(null);

  const handleHover = useCallback((region: CloudRegion | null, x: number, y: number) => {
    if (!region) { setHovered(null); return; }
    setHovered({ region, x, y });
  }, []);

  const handleSelect = useCallback((region: CloudRegion) => {
    setSelected((prev) => (prev?.id === region.id ? null : region));
    setHovered(null);
  }, []);

  return (
    <Section id="architecture" title="Global Cloud Infrastructure" subtitle="Interactive visualization of AWS, Google Cloud, and Microsoft Azure regions across the globe">
      <div className="flex flex-col gap-8 xl:flex-row">
        {/* Globe */}
        <div className="relative min-h-[500px] flex-1 lg:min-h-[600px]">
          <div className="absolute inset-0 rounded-2xl border border-white/5 bg-black/20">
            <Canvas camera={{ position: [0, 1.5, 7], fov: 45 }} gl={{ antialias: true, alpha: true }} dpr={[1, 2]}>
              <GlobeScene filter={filter} onHover={handleHover} onSelect={handleSelect} />
            </Canvas>
          </div>
          {/* Floating legend */}
          <div className="absolute bottom-4 left-4 z-10">
            <Legend filter={filter} setFilter={setFilter} />
          </div>
          {/* Disclaimer */}
          <p className="absolute bottom-4 right-4 z-10 max-w-[200px] text-right text-[10px] leading-tight text-white/30">
            Visualization of major public cloud regions for educational and portfolio demonstration purposes.
          </p>
        </div>

        {/* Sidebar */}
        <div className="flex w-full flex-col gap-6 xl:w-80">
          <StatsPanel />
          <AnimatePresence>
            {selected && (
              <DetailPanel region={selected} onClose={() => setSelected(null)} />
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Tooltip (outside everything) */}
      <Tooltip region={hovered?.region ?? null} x={hovered?.x ?? 0} y={hovered?.y ?? 0} />
    </Section>
  );
}