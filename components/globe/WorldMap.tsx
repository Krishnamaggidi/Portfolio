'use client';

import { useCallback, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { PROVIDERS, REGIONS, type CloudProvider, type CloudRegion } from '@/data/cloudRegions';
import { cn } from '@/lib/utils';

/* ── Projection ─────────────────────────────────────────── */
const VW = 1000;
const VH = 500;

function project(lat: number, lon: number): [number, number] {
  return [
    ((lon + 180) / 360) * VW,
    ((90 - lat) / 180) * VH,
  ];
}

/* ── Continent outlines (simplified equirectangular) ───── */
const CONTINENTS: [number, number][][] = [
  // North America
  [[72,-168],[70,-140],[62,-110],[55,-80],[50,-60],[42,-65],[30,-82],[25,-80],[18,-88],[10,-84],[8,-78],[10,-62],[20,-75],[25,-80],[30,-90],[30,-115],[40,-125],[48,-128],[55,-135],[60,-150],[65,-168]],
  // South America
  [[12,-72],[10,-62],[8,-60],[5,-52],[0,-50],[-5,-35],[-10,-37],[-18,-40],[-23,-43],[-30,-50],[-40,-62],[-50,-72],[-55,-68],[-55,-72],[-48,-75],[-35,-72],[-25,-70],[-15,-75],[-5,-78],[5,-78],[8,-77],[12,-72]],
  // Europe
  [[72,25],[70,30],[65,30],[60,28],[58,25],[55,20],[55,12],[54,8],[52,2],[48,-5],[44,-9],[38,-9],[36,-6],[36,0],[38,15],[40,20],[42,28],[45,30],[48,30],[50,22],[55,24],[58,28],[62,30],[68,28],[72,25]],
  // Africa
  [[37,10],[37,20],[32,32],[25,36],[20,38],[12,44],[5,42],[0,42],[-5,40],[-10,40],[-15,38],[-22,35],[-28,32],[-34,26],[-35,20],[-30,18],[-25,15],[-15,12],[-5,10],[0,10],[5,2],[5,-5],[8,-13],[15,-17],[20,-17],[25,-14],[30,-10],[35,-2],[37,10]],
  // Asia
  [[72,25],[70,40],[65,50],[60,60],[65,75],[68,85],[70,100],[68,120],[65,140],[62,160],[60,165],[55,160],[50,143],[45,145],[40,142],[35,140],[30,122],[25,120],[22,114],[20,110],[10,106],[8,105],[5,103],[0,104],[-5,105],[-8,106],[-8,115],[0,120],[5,118],[10,108],[22,108],[25,105],[28,98],[22,88],[25,80],[20,72],[28,68],[30,58],[35,52],[38,48],[42,45],[45,40],[48,38],[50,30],[55,28],[60,30],[65,28],[72,25]],
  // Australia
  [[-15,130],[-18,122],[-22,114],[-28,114],[-32,116],[-35,118],[-38,145],[-37,148],[-34,151],[-28,153],[-22,150],[-17,147],[-15,140],[-14,135],[-15,130]],
];

/* ── Helpers ────────────────────────────────────────────── */
const P_COLOR: Record<CloudProvider, string> = { aws: '#FF9900', gcp: '#4285F4', azure: '#00BCF2' };
const P_SPEED: Record<CloudProvider, number> = { aws: 1.2, gcp: 1.0, azure: 1.1 };

function makeArcPath(a: [number, number], b: [number, number]): string {
  const mx = (a[0] + b[0]) / 2;
  const my = (a[1] + b[1]) / 2;
  const dist = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const curve = Math.min(dist * 0.3, 80);
  return `M ${a[0]} ${a[1]} Q ${mx} ${my - curve} ${b[0]} ${b[1]}`;
}

/* ── Component ──────────────────────────────────────────── */
export function WorldMap({ embedded = false }: { embedded?: boolean }) {
  const [filter, setFilter] = useState<CloudProvider | 'all'>('all');
  const [hovered, setHovered] = useState<CloudRegion | null>(null);
  const [selected, setSelected] = useState<CloudRegion | null>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const handleMarkerHover = useCallback((region: CloudRegion | null, x: number, y: number) => {
    setHovered(region);
    setMousePos({ x, y });
  }, []);

  const handleMarkerClick = useCallback((region: CloudRegion) => {
    setSelected((prev) => (prev?.id === region.id ? null : region));
  }, []);

  // Build arcs per provider (connect consecutive regions)
  const arcs = useMemo(() => {
    const result: { id: string; provider: CloudProvider; from: [number, number]; to: [number, number] }[] = [];
    for (const provider of ['aws', 'gcp', 'azure'] as CloudProvider[]) {
      const pRegions = REGIONS.filter((r) => r.provider === provider);
      for (let i = 0; i < pRegions.length - 1; i++) {
        result.push({
          id: `${provider}-${i}`,
          provider,
          from: project(pRegions[i].lat, pRegions[i].lon),
          to: project(pRegions[i + 1].lat, pRegions[i + 1].lon),
        });
      }
    }
    return result;
  }, []);

  const content = (
      <div className="flex flex-col gap-4">
        {/* Map — full width */}
        <div className="relative overflow-hidden rounded-2xl border border-white/5 bg-black/20">
          <svg
            viewBox={`0 0 ${VW} ${VH}`}
            className="w-full h-auto"
            preserveAspectRatio="xMidYMid meet"
          >
            <defs>
              {/* Grid pattern */}
              <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
                <path d="M 50 0 L 0 0 0 50" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />
              </pattern>
              {/* Glow filters for each provider */}
              <filter id="glow-aws"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              <filter id="glow-gcp"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
              <filter id="glow-azure"><feGaussianBlur stdDeviation="4" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
            </defs>

            {/* Background grid */}
            <rect width={VW} height={VH} fill="url(#grid)" />

            {/* Continent outlines */}
            {CONTINENTS.map((points, i) => (
              <polygon
                key={i}
                points={points.map((p) => project(p[0], p[1]).join(',')).join(' ')}
                fill="rgba(255,255,255,0.03)"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="0.8"
              />
            ))}

            {/* Connection arcs */}
            {arcs.map((arc) => {
              if (filter !== 'all' && filter !== arc.provider) return null;
              const color = P_COLOR[arc.provider];
              const speed = P_SPEED[arc.provider];
              const path = makeArcPath(arc.from, arc.to);
              return (
                <g key={arc.id}>
                  {/* Static arc line */}
                  <path
                    d={path}
                    fill="none"
                    stroke={color}
                    strokeWidth="1"
                    strokeOpacity="0.2"
                    strokeDasharray="4,4"
                  />
                  {/* Animated packet */}
                  <circle r="2.5" fill={color} opacity="0.9">
                    <animateMotion
                      dur={`${8 / speed}s`}
                      repeatCount="indefinite"
                      path={path}
                    />
                  </circle>
                </g>
              );
            })}

            {/* Region markers */}
            {REGIONS.map((region) => {
              if (filter !== 'all' && filter !== region.provider) return null;
              const [x, y] = project(region.lat, region.lon);
              const color = P_COLOR[region.provider];
              const isHovered = hovered?.id === region.id;
              const isSelected = selected?.id === region.id;
              return (
                <g key={region.id}>
                  {/* Outer glow */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered || isSelected ? 10 : 6}
                    fill={color}
                    opacity={isHovered || isSelected ? 0.2 : 0.1}
                    className="transition-all duration-200"
                  />
                  {/* Core dot */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isHovered || isSelected ? 4 : 2.5}
                    fill={color}
                    className="transition-all duration-200 cursor-pointer"
                    onMouseEnter={(e) => handleMarkerHover(region, e.clientX, e.clientY)}
                    onMouseLeave={() => handleMarkerHover(null, 0, 0)}
                    onMouseMove={(e) => setMousePos({ x: e.clientX, y: e.clientY })}
                    onClick={() => handleMarkerClick(region)}
                    filter={isHovered || isSelected ? `url(#glow-${region.provider})` : undefined}
                  />
                </g>
              );
            })}
          </svg>

          {/* Legend */}
          <div className="absolute bottom-3 left-3 z-10">
            <div className="flex flex-wrap gap-1.5">
              {([
                { id: 'all', label: 'All', color: '#fff' },
                { id: 'aws', label: 'AWS', color: '#FF9900' },
                { id: 'gcp', label: 'GCP', color: '#4285F4' },
                { id: 'azure', label: 'Azure', color: '#00BCF2' },
              ] as const).map((item) => (
                <button
                  key={item.id}
                  onClick={() => setFilter(item.id)}
                  className={cn(
                    'flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-[11px] font-medium transition-all',
                    filter === item.id
                      ? 'border-white/30 bg-white/10 text-foreground'
                      : 'border-white/10 bg-white/5 text-muted-foreground hover:border-white/20'
                  )}
                >
                  {item.id !== 'all' && <span className="h-1.5 w-1.5 rounded-full" style={{ background: item.color }} />}
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Disclaimer */}
          <p className="absolute bottom-3 right-3 text-[9px] text-white/25">
            Visualization of major public cloud regions for educational and portfolio demonstration purposes.
          </p>
        </div>

        {/* Provider stats — compact row below map */}
        <div className="grid grid-cols-3 gap-3">
          {PROVIDERS.map((p) => (
            <div key={p.id} className="glass rounded-xl border border-white/10 px-4 py-3">
              <div className="mb-1.5 flex items-center gap-2">
                <span className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                <span className="text-xs font-semibold text-foreground">{p.label}</span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-base font-bold text-foreground">{p.regions}</p>
                  <p className="text-[10px] text-muted-foreground">Regions</p>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">{p.availabilityZones}</p>
                  <p className="text-[10px] text-muted-foreground">AZs</p>
                </div>
                <div>
                  <p className="text-base font-bold text-foreground">{p.coreServices}</p>
                  <p className="text-[10px] text-muted-foreground">Services</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating detail panel (shows when a region is clicked) */}
        <AnimatePresence mode="wait">
          {selected && (
            <motion.div
              key={selected.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="glass rounded-xl border border-white/10 p-5 shadow-xl shadow-black/40"
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <div className="mb-1 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: P_COLOR[selected.provider] }} />
                    <span className="text-xs font-medium text-muted-foreground">
                      {PROVIDERS.find((p) => p.id === selected.provider)?.label}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-foreground">{selected.name}</h3>
                  <p className="font-mono text-xs text-muted-foreground">{selected.code}</p>
                </div>
                <button onClick={() => setSelected(null)} className="rounded p-1 text-muted-foreground hover:text-foreground">✕</button>
              </div>
              <p className="mb-3 text-sm leading-relaxed text-muted-foreground">{selected.description}</p>
              <div className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-xs">
                {[
                  { label: 'Services', value: selected.services.join(', ') },
                  { label: 'Workloads', value: selected.workloads.join(', ') },
                  { label: 'Security', value: selected.securityCapabilities.join(', ') },
                  { label: 'Certifications', value: selected.certifications.join(', ') },
                ].map((s) => (
                  <div key={s.label}>
                    <p className="font-semibold uppercase tracking-wider text-muted-foreground/70">{s.label}</p>
                    <p className="mt-0.5 text-foreground/80">{s.value}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center gap-3 rounded-lg bg-white/5 p-2.5">
                <p className="font-semibold uppercase tracking-wider text-muted-foreground/70 text-xs">Availability Zones</p>
                <p className="text-xl font-bold" style={{ color: P_COLOR[selected.provider] }}>{selected.availabilityZones}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
  );

  if (embedded) return content;

  return (
    <Section
      id="architecture"
      title="Global Cloud Infrastructure"
      subtitle="Interactive visualization of AWS, Google Cloud, and Microsoft Azure regions across the globe"
    >
      {content}
    </Section>
  );
}