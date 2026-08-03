'use client';

import { useState, useEffect, type ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Activity, X, Sparkles, Trophy } from 'lucide-react';
import { FaAws, FaDocker } from 'react-icons/fa';
import { SiKubernetes, SiTerraform, SiPython } from 'react-icons/si';
import { VscAzure } from 'react-icons/vsc';
import { Section } from '@/components/layout/Section';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

/* ==================================================================
 * Data model — a single source of truth for every skill planet.
 * ================================================================== */

interface Satellite {
  name: string;
  level: number;
}

interface SkillPlanet {
  id: string;
  name: string;
  /** Orbit radius from the core, in cqw units of the square canvas. */
  radius: number;
  /** Full orbit duration in seconds. */
  speed: number;
  /** Starting angle in degrees. */
  baseAngle: number;
  /** Planet badge diameter in cqw. */
  size: number;
  icon: ReactNode;
  accent: string;
  glow: string;
  text: string;
  proficiency: number;
  years: number;
  description: string;
  achievements: string[];
  tools: string[];
  certifications: string[];
  projects: string[];
  satellites: Satellite[];
}

const PLANETS: SkillPlanet[] = [
  {
    id: 'aws',
    name: 'AWS',
    radius: 15,
    speed: 18,
    baseAngle: 0,
    size: 9,
    icon: <FaAws />,
    accent: 'from-orange-500 to-amber-400',
    glow: 'shadow-[0_0_30px_rgba(255,153,0,0.5)]',
    text: 'text-amber-400',
    proficiency: 92,
    years: 4,
    description:
      'Designing and operating resilient, cost-optimized AWS environments — from VPC networking to serverless and everything between.',
    achievements: [
      'Cut infrastructure setup time by 70% with Terraform-driven provisioning',
      'Reduced monthly cloud spend by 30% via right-sizing and lifecycle policies',
      'Migrated 30+ stateful workloads to EKS with zero user-visible downtime',
    ],
    tools: ['EC2', 'VPC', 'S3', 'RDS', 'Lambda', 'CloudWatch', 'IAM', 'EKS'],
    certifications: ['AWS Solutions Architect', 'AWS Security'],
    projects: ['Secure Cloud Platform', 'CSPM Dashboard'],
    satellites: [
      { name: 'EC2', level: 92 },
      { name: 'S3', level: 90 },
      { name: 'IAM', level: 88 },
    ],
  },
  {
    id: 'docker',
    name: 'Docker',
    radius: 15,
    speed: 22,
    baseAngle: 180,
    size: 8.5,
    icon: <FaDocker />,
    accent: 'from-cyan-500 to-sky-400',
    glow: 'shadow-[0_0_30px_rgba(36,150,237,0.5)]',
    text: 'text-cyan-400',
    proficiency: 94,
    years: 4,
    description:
      'Containerizing applications with multi-stage builds, small images, and runtime hardening baked into every Dockerfile.',
    achievements: [
      'Shrank average image size by 65% with multi-stage builds',
      'Standardized container security across 40+ microservices',
      'Introduced BuildKit and layer caching, cutting build time by 50%',
    ],
    tools: ['Dockerfile', 'Compose', 'Multi-stage', 'Registry', 'Secrets'],
    certifications: ['Docker Certified Associate'],
    projects: ['Kubernetes Pipeline', 'Secure Cloud Platform'],
    satellites: [
      { name: 'Compose', level: 90 },
      { name: 'Registry', level: 88 },
      { name: 'BuildKit', level: 82 },
    ],
  },
  {
    id: 'azure',
    name: 'Azure',
    radius: 27,
    speed: 26,
    baseAngle: 0,
    size: 8.5,
    icon: <VscAzure />,
    accent: 'from-sky-500 to-blue-400',
    glow: 'shadow-[0_0_30px_rgba(0,120,212,0.5)]',
    text: 'text-sky-400',
    proficiency: 85,
    years: 3,
    description:
      'Architecting on Azure — identity-first access with Entra ID, managed Kubernetes via AKS, and governance with Azure Policy.',
    achievements: [
      'Rolled out Azure Policy guardrails across 12 landing zones',
      'Reduced incident time-to-detect by 40% with Azure Monitor alerts',
      'Automated ARM template deployments for repeatable environments',
    ],
    tools: ['AKS', 'VNet', 'Entra ID', 'ARM', 'Azure Policy', 'App Service'],
    certifications: ['Azure Administrator (AZ-104)'],
    projects: ['Multi-Cloud Platform', 'Secure Cloud Platform'],
    satellites: [
      { name: 'AKS', level: 86 },
      { name: 'Entra ID', level: 82 },
      { name: 'ARM', level: 78 },
    ],
  },
  {
    id: 'kubernetes',
    name: 'Kubernetes',
    radius: 27,
    speed: 30,
    baseAngle: 120,
    size: 9.5,
    icon: <SiKubernetes />,
    accent: 'from-indigo-500 to-blue-400',
    glow: 'shadow-[0_0_30px_rgba(50,108,229,0.5)]',
    text: 'text-indigo-400',
    proficiency: 88,
    years: 4,
    description:
      'Running production clusters on EKS, AKS and GKE — GitOps-driven, with network policies, RBAC, and autoscaling by default.',
    achievements: [
      'Ran GitOps deployments for 200+ services with ArgoCD',
      'Achieved 99.99% deployment success via rolling updates and health gates',
      'Hardened clusters with RBAC, network policies, and Pod security standards',
    ],
    tools: ['EKS', 'AKS', 'GKE', 'Helm', 'ArgoCD', 'Istio', 'RBAC', 'HPA'],
    certifications: ['CKA', 'CKS'],
    projects: ['Kubernetes Pipeline', 'GitOps Platform'],
    satellites: [
      { name: 'Helm', level: 86 },
      { name: 'ArgoCD', level: 84 },
      { name: 'Pods', level: 92 },
    ],
  },
  {
    id: 'terraform',
    name: 'Terraform',
    radius: 27,
    speed: 34,
    baseAngle: 240,
    size: 8.5,
    icon: <SiTerraform />,
    accent: 'from-purple-500 to-violet-400',
    glow: 'shadow-[0_0_30px_rgba(123,66,188,0.5)]',
    text: 'text-purple-400',
    proficiency: 90,
    years: 4,
    description:
      'Everything-as-code with reusable, security-hardened Terraform modules — plan-driven, state-safe, and policy-checked with OPA.',
    achievements: [
      'Built 30+ reusable modules used across three cloud providers',
      'Prevented 120+ misconfigurations by gating plans with Checkov & OPA',
      'Enabled self-service infrastructure for 15+ product teams',
    ],
    tools: ['HCL', 'Modules', 'Remote State', 'Workspaces', 'Checkov', 'OPA'],
    certifications: ['HashiCorp Terraform Associate'],
    projects: ['Secure Cloud Platform', 'Terraform Modules'],
    satellites: [
      { name: 'Modules', level: 90 },
      { name: 'State', level: 86 },
      { name: 'HCL', level: 92 },
    ],
  },
  {
    id: 'python',
    name: 'Python',
    radius: 39,
    speed: 40,
    baseAngle: 0,
    size: 8.5,
    icon: <SiPython />,
    accent: 'from-yellow-400 to-amber-500',
    glow: 'shadow-[0_0_30px_rgba(255,212,59,0.45)]',
    text: 'text-yellow-400',
    proficiency: 88,
    years: 5,
    description:
      'Automating everything from cloud SDKs and CI tooling to compliance reporting — clean, typed, testable Python.',
    achievements: [
      'Automated compliance reporting, saving 10+ engineer-hours weekly',
      'Built internal CLI tooling used by 25+ engineers daily',
      'Achieved 90%+ test coverage on automation services',
    ],
    tools: ['Boto3', 'az-cli', 'Pytest', 'FastAPI', 'Click', 'Type Hints'],
    certifications: ['PCEP'],
    projects: ['CSPM Dashboard', 'Pipeline Tooling'],
    satellites: [
      { name: 'Boto3', level: 90 },
      { name: 'FastAPI', level: 78 },
      { name: 'Pytest', level: 84 },
    ],
  },
  {
    id: 'security',
    name: 'Security',
    radius: 39,
    speed: 46,
    baseAngle: 120,
    size: 9,
    icon: <Shield />,
    accent: 'from-rose-500 to-red-400',
    glow: 'shadow-[0_0_30px_rgba(244,63,94,0.5)]',
    text: 'text-rose-400',
    proficiency: 90,
    years: 3,
    description:
      'Shift-left security that never slows developers down — SAST, SCA, container and IaC scanning gated inside the pipeline.',
    achievements: [
      'Embedded SAST, SCA, and container scanning, reducing vulnerabilities by 85%',
      'Enforced IaC security with Checkov and OPA across 326 resources',
      'Cut mean time-to-remediate by 60% with prioritized, automated findings',
    ],
    tools: ['SonarQube', 'Snyk', 'Trivy', 'Checkov', 'OPA', 'Prisma Cloud'],
    certifications: ['CKS', 'AWS Security'],
    projects: ['Security Posture', 'Secure Cloud Platform'],
    satellites: [
      { name: 'SonarQube', level: 88 },
      { name: 'Snyk', level: 82 },
      { name: 'Trivy', level: 86 },
    ],
  },
  {
    id: 'monitoring',
    name: 'Monitoring',
    radius: 39,
    speed: 52,
    baseAngle: 240,
    size: 8.5,
    icon: <Activity />,
    accent: 'from-emerald-500 to-teal-400',
    glow: 'shadow-[0_0_30px_rgba(16,185,129,0.5)]',
    text: 'text-emerald-400',
    proficiency: 86,
    years: 4,
    description:
      'End-to-end observability — metrics, logs and traces unified so every incident has a story and every dashboard tells the truth.',
    achievements: [
      'Unified metrics, logs, and traces into one observability platform',
      'Cut alert noise by 70% with smart alerting and SLO burn-rate rules',
      'Instrumented 200+ services with OpenTelemetry auto-instrumentation',
    ],
    tools: ['Prometheus', 'Grafana', 'Datadog', 'ELK', 'OpenTelemetry'],
    certifications: ['Grafana LTAM'],
    projects: ['Observability Stack', 'CSPM Dashboard'],
    satellites: [
      { name: 'Prometheus', level: 88 },
      { name: 'Grafana', level: 90 },
      { name: 'ELK', level: 80 },
    ],
  },
];

/* Deterministic ambient particles — hydration-safe (no Math.random). */
const PARTICLES = Array.from({ length: 20 }, (_, i) => ({
  left: (i * 37.7) % 100,
  top: (i * 61.8) % 100,
  size: 1.4 + (i % 3),
  delay: (i % 9) * 0.7,
  duration: 6 + (i % 5),
  opacity: 0.14 + (i % 4) * 0.1,
}));

/* ==================================================================
 * Core — the large glowing "KM" star
 * ================================================================== */
function Core() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      {/* Aurora / nebula backdrop */}
      <div className="absolute h-[42cqw] w-[42cqw] rounded-full bg-[radial-gradient(circle,rgba(99,102,241,0.22),transparent_65%)] blur-xl" />

      {/* Pulsing halos */}
      <motion.div
        animate={{ scale: [1, 1.16, 1], opacity: [0.5, 0.18, 0.5] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-[21cqw] w-[21cqw] rounded-full border border-blue-400/30"
      />
      <motion.div
        animate={{ scale: [1.1, 1, 1.1], opacity: [0.2, 0.4, 0.2] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute h-[17cqw] w-[17cqw] rounded-full border border-purple-400/25"
      />

      {/* Core body */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="relative flex h-[15cqw] w-[15cqw] items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-600"
        style={{
          boxShadow:
            '0 0 40px rgba(99,102,241,0.55), 0 0 100px rgba(139,92,246,0.35)',
        }}
      >
        <div className="absolute inset-2 rounded-full bg-gradient-to-br from-white/20 to-transparent blur-[2px]" />
        <div className="relative z-10 text-center">
          <p className="font-extrabold tracking-tight text-white" style={{ fontSize: '4.4cqw' }}>
            KM
          </p>
          <p className="uppercase tracking-[0.3em] text-white/70" style={{ fontSize: '1.5cqw' }}>
            Core
          </p>
        </div>
      </motion.div>
    </div>
  );
}

/* ==================================================================
 * Orbit ring — centered on the canvas via calc(50% - radius)
 * ================================================================== */
function OrbitRing({ radius }: { radius: number }) {
  const dia = radius * 2;
  return (
    <div
      className="pointer-events-none absolute rounded-full border border-white/[0.06]"
      style={{
        left: `calc(50% - ${radius}cqw)`,
        top: `calc(50% - ${radius}cqw)`,
        width: `${dia}cqw`,
        height: `${dia}cqw`,
      }}
    >
      {/* Slowly-crawling dashed trail */}
      <motion.div
        className="pointer-events-none absolute inset-0 rounded-full border border-dashed border-white/[0.08]"
        animate={{ rotate: 360 }}
        transition={{ duration: 120, ease: 'linear', repeat: Infinity }}
      />
    </div>
  );
}

/* ==================================================================
 * Satellite — CSS-compositor orbit around its planet (cheap, 60fps)
 * ================================================================== */
function Satellite({
  planet,
  index,
  count,
  dimmed,
}: {
  planet: SkillPlanet;
  index: number;
  count: number;
  dimmed: boolean;
}) {
  const orbitRadius = planet.size * 0.72;
  const dot = Math.max(2.2, planet.size * 0.3);
  const duration = 10 + index * 2.5;

  return (
    <div
      className="pointer-events-none absolute left-1/2 top-1/2 z-0"
      style={{ width: 0, height: 0 }}
      aria-hidden="true"
    >
      <span
        className="absolute block rounded-full bg-white/90 transition-opacity duration-500"
        style={
          {
            '--orbit-radius': `${orbitRadius}cqw`,
            animation: `orbit ${duration}s linear infinite`,
            animationDelay: `-${(index / count) * duration}s`,
            width: `${dot}cqw`,
            height: `${dot}cqw`,
            marginLeft: `-${dot / 2}cqw`,
            marginTop: `-${dot / 2}cqw`,
            boxShadow: '0 0 8px rgba(148,163,184,0.8)',
            opacity: dimmed ? 0.25 : 1,
          } as React.CSSProperties
        }
        title={planet.satellites[index].name}
      />
    </div>
  );
}

/* ==================================================================
 * Planet — CSS orbit around the sun + Framer Motion interactions
 * ================================================================== */
function Planet({
  planet,
  selected,
  dimmed,
  onSelect,
}: {
  planet: SkillPlanet;
  selected: boolean;
  dimmed: boolean;
  onSelect: (id: string, clientX: number) => void;
}) {
  const labelSize = Math.max(2.7, planet.size * 0.38);

  return (
    /* Pivot at the canvas center; the wrapper orbits it via CSS. */
    <div className="absolute left-1/2 top-1/2 z-10" style={{ width: 0, height: 0 }}>
      <div
        style={
          {
            '--orbit-radius': `${planet.radius}cqw`,
            animation: `orbit ${planet.speed}s linear infinite`,
            animationDelay: `-${(planet.baseAngle / 360) * planet.speed}s`,
          } as React.CSSProperties
        }
      >
        {/* Badge box, centered on the orbit point via negative margins */}
        <div
          className="relative transition-opacity duration-500"
          style={{
            width: `${planet.size}cqw`,
            height: `${planet.size}cqw`,
            marginLeft: `-${planet.size / 2}cqw`,
            marginTop: `-${planet.size / 2}cqw`,
            opacity: dimmed ? 0.28 : 1,
          }}
        >
          {/* Satellites */}
          {planet.satellites.map((sat, i) => (
            <Satellite
              key={sat.name}
              planet={planet}
              index={i}
              count={planet.satellites.length}
              dimmed={dimmed}
            />
          ))}

          {/* Planet badge */}
          <motion.button
            onClick={(event) => onSelect(planet.id, event.clientX)}
            data-skill-planet={planet.id}
            aria-pressed={selected}
            aria-label={`${planet.name} — proficiency ${planet.proficiency}%`}
            animate={{ scale: selected ? 1.15 : 1 }}
            whileHover={{ scale: selected ? 1.22 : 1.1 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 400, damping: 18 }}
            className={cn(
              'pointer-events-auto absolute inset-0 z-10 flex items-center justify-center rounded-full border border-white/15 bg-gradient-to-br text-white',
              'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
              planet.accent,
              planet.glow,
              selected && 'border-white/50'
            )}
            style={{ fontSize: `${planet.size * 0.44}cqw` }}
          >
            {planet.icon}

            {/* Selected glowing ring */}
            {selected && (
              <motion.span
                className={cn('absolute -inset-[22%] rounded-full border-2', planet.text)}
                animate={{ scale: [1, 1.18, 1], opacity: [0.8, 0.35, 0.8] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                style={{ boxShadow: `0 0 18px currentColor` }}
              />
            )}
          </motion.button>

          {/* Label */}
          <span
            data-skill-planet={planet.id}
            onClick={(event) => onSelect(planet.id, event.clientX)}
            className={cn(
              'absolute left-1/2 top-full z-10 mt-1.5 cursor-pointer whitespace-nowrap font-medium tracking-wide transition-opacity duration-500',
              selected ? planet.text : 'text-foreground/80',
              dimmed && 'opacity-30'
            )}
            style={{ fontSize: `${labelSize}cqw` }}
          >
            {planet.name}
          </span>
        </div>
      </div>
    </div>
  );
}

/* ==================================================================
 * Info card — reusable panel driven by the selected planet
 * ================================================================== */
function InfoCard({
  planet,
  sourceDir,
  onClose,
}: {
  planet: SkillPlanet;
  sourceDir: number;
  onClose: () => void;
}) {
  const { value: proficiency, ref } = useAnimatedCounter({
    end: planet.proficiency,
    duration: 1300,
  });

  return (
    <motion.div
      key={planet.id}
      data-skill-card
      initial={{ opacity: 0, y: -44, x: sourceDir * 56, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      exit={{ opacity: 0, y: -28, x: sourceDir * 40, scale: 0.97 }}
      transition={{ type: 'spring', stiffness: 300, damping: 28 }}
      className="relative mx-auto mt-14 w-full max-w-3xl rounded-2xl border border-white/10 bg-white/[0.04] p-8 backdrop-blur-xl sm:p-10"
    >
      {/* Accent glow */}
      <div
        aria-hidden="true"
        className={cn(
          'pointer-events-none absolute -top-24 left-1/2 h-48 w-96 -translate-x-1/2 rounded-full bg-gradient-to-br opacity-25 blur-3xl',
          planet.accent
        )}
      />

      {/* Header */}
      <div className="relative flex items-start justify-between gap-4">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'flex h-14 w-14 flex-shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br text-white',
              planet.accent,
              planet.glow
            )}
            style={{ fontSize: '28px' }}
          >
            {planet.icon}
          </div>
          <div>
            <h3 className="text-2xl font-bold text-foreground">{planet.name}</h3>
            <p className="text-sm text-muted-foreground">
              {planet.years} {planet.years === 1 ? 'year' : 'years'} of hands-on experience
            </p>
          </div>
        </div>
        <button
          onClick={onClose}
          aria-label="Close details"
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-muted-foreground transition-colors hover:bg-white/5 hover:text-foreground focus-visible:outline-2 focus-visible:outline-primary"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="relative mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Left — description, achievements, proficiency */}
        <div className="space-y-5">
          <p className="text-sm leading-relaxed text-muted-foreground">
            {planet.description}
          </p>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Key achievements
            </p>
            <ul className="space-y-2">
              {planet.achievements.map((achievement) => (
                <li
                  key={achievement}
                  className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
                >
                  <Trophy className={cn('mt-0.5 h-3.5 w-3.5 flex-shrink-0', planet.text)} />
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>

          <div ref={ref}>
            <div className="mb-1.5 flex items-baseline justify-between">
              <span className="text-sm font-medium text-foreground">Proficiency</span>
              <span className={cn('font-mono text-lg font-bold', planet.text)}>
                {proficiency}%
              </span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-white/10">
              <motion.div
                className={cn('h-full rounded-full bg-gradient-to-r', planet.accent)}
                initial={{ width: 0 }}
                animate={{ width: `${planet.proficiency}%` }}
                transition={{ duration: 1.1, ease: 'easeOut' }}
              />
            </div>
          </div>
        </div>

        {/* Right — related techs, tools, certs, projects */}
        <div className="space-y-5">
          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Related technologies
            </p>
            <div className="space-y-2.5">
              {planet.satellites.map((sat) => (
                <div key={sat.name} className="flex items-center gap-3">
                  <span className="w-24 text-sm text-muted-foreground">{sat.name}</span>
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                    <motion.div
                      className={cn('h-full rounded-full bg-gradient-to-r', planet.accent)}
                      initial={{ width: 0 }}
                      animate={{ width: `${sat.level}%` }}
                      transition={{ duration: 0.8, ease: 'easeOut' }}
                    />
                  </div>
                  <span className="w-8 text-right font-mono text-xs text-muted-foreground">
                    {sat.level}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Tools & platforms
            </p>
            <div className="flex flex-wrap gap-1.5">
              {planet.tools.map((tool) => (
                <span
                  key={tool}
                  className={cn(
                    'rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs font-medium',
                    planet.text
                  )}
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Certifications
            </p>
            <div className="flex flex-wrap gap-1.5">
              {planet.certifications.map((cert) => (
                <span
                  key={cert}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 text-xs text-muted-foreground"
                >
                  <Sparkles className="h-3 w-3 text-primary" />
                  {cert}
                </span>
              ))}
            </div>
          </div>

          <div>
            <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Related projects
            </p>
            <div className="space-y-2">
              {planet.projects.map((project) => (
                <a
                  key={project}
                  href="#projects"
                  className="group flex items-center justify-between rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-muted-foreground transition-colors hover:border-white/20 hover:text-foreground"
                >
                  {project}
                  <span className="text-xs text-primary opacity-0 transition-opacity group-hover:opacity-100">
                    View →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ==================================================================
 * SkillsSection — the solar system
 * ================================================================== */
export function SkillsSection() {
  const [selected, setSelected] = useState<string | null>(null);
  const [sourceDir, setSourceDir] = useState(0);
  const selectedPlanet = PLANETS.find((p) => p.id === selected) ?? null;

  const handleSelect = (id: string, clientX: number) => {
    // Directional cue: where did the click come from relative to center?
    const center = typeof window !== 'undefined' ? window.innerWidth / 2 : 0;
    const dir = Math.max(-1, Math.min(1, (clientX - center) / (center * 0.6)));
    setSourceDir(dir);
    setSelected((current) => (current === id ? null : id));
  };

  /* Close on Escape or on any click that is neither a planet nor the card. */
  useEffect(() => {
    if (!selected) return;

    const handleDocumentClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      if (!target) return;
      if (target.closest('[data-skill-card]')) return;
      if (target.closest('[data-skill-planet]')) return;
      setSelected(null);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelected(null);
    };

    document.addEventListener('click', handleDocumentClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('click', handleDocumentClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [selected]);

  return (
    <Section
      id="skills"
      title="Skills Galaxy"
      subtitle="A living solar system of my technical universe — click any planet to explore proficiency, tools, and certifications."
    >
      {/* Flex wrapper guarantees the square canvas is centered horizontally. */}
      <div className="flex w-full justify-center">
        {/* Square canvas; width + height are inline so they can never be purged
            or miscompiled, and cqw units resolve against this container. */}
        <div
          className="relative"
          style={{
            width: 'min(92vw, 660px)',
            height: 'min(92vw, 660px)',
            containerType: 'inline-size',
          }}
        >
          {/* Ambient particles */}
          {PARTICLES.map((p, i) => (
            <motion.span
              key={i}
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full bg-white"
              style={{
                left: `${p.left}%`,
                top: `${p.top}%`,
                width: `${p.size}cqw`,
                height: `${p.size}cqw`,
                opacity: p.opacity,
              }}
              animate={{
                y: [0, -14, 0],
                opacity: [p.opacity, p.opacity * 0.4, p.opacity],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
            />
          ))}

          {/* Orbit rings — one per unique radius */}
          {Array.from(new Set(PLANETS.map((planet) => planet.radius))).map(
            (radius) => (
              <OrbitRing key={radius} radius={radius} />
            )
          )}

          {/* Planets */}
          {PLANETS.map((planet) => (
            <Planet
              key={planet.id}
              planet={planet}
              selected={selected === planet.id}
              dimmed={selected !== null && selected !== planet.id}
              onSelect={handleSelect}
            />
          ))}

          {/* Core */}
          <Core />
        </div>
      </div>

      {/* Floating info card — driven by the selected planet (no hardcoding).
          popLayout swaps the card immediately when switching planets. */}
      <AnimatePresence mode="popLayout">
        {selectedPlanet && (
          <InfoCard
            planet={selectedPlanet}
            sourceDir={sourceDir}
            onClose={() => setSelected(null)}
          />
        )}
      </AnimatePresence>
    </Section>
  );
}