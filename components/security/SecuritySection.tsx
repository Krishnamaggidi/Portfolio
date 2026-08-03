'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useMemo } from 'react';
import {
  Shield,
  ShieldCheck,
  ShieldAlert,
  Scan,
  FileSearch,
  PackageSearch,
  Container,
  FileCode2,
  CloudCog,
  Lock,
  Eye,
  Bug,
  Wifi,
  Database,
  Server,
  Globe,
  Activity,
  Circle,
} from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

interface ScanResult {
  id: string;
  name: string;
  score: number;
  status: 'pass' | 'warn' | 'fail';
  findings: number;
  icon: React.ReactNode;
  coverage: string;
}

const SCANS: ScanResult[] = [
  { id: 'sast', name: 'SAST', score: 94, status: 'pass', findings: 3, icon: <FileSearch className="w-4 h-4" />, coverage: 'All source files' },
  { id: 'dast', name: 'DAST', score: 88, status: 'pass', findings: 5, icon: <Eye className="w-4 h-4" />, coverage: 'All endpoints' },
  { id: 'secrets', name: 'Secrets Scan', score: 97, status: 'pass', findings: 1, icon: <Lock className="w-4 h-4" />, coverage: 'Git history + code' },
  { id: 'dependency', name: 'Dependency Scan', score: 91, status: 'pass', findings: 8, icon: <PackageSearch className="w-4 h-4" />, coverage: '1,284 packages' },
  { id: 'container', name: 'Container Scan', score: 89, status: 'warn', findings: 12, icon: <Container className="w-4 h-4" />, coverage: '47 images' },
  { id: 'terraform', name: 'Terraform Scan', score: 95, status: 'pass', findings: 2, icon: <FileCode2 className="w-4 h-4" />, coverage: '326 resources' },
  { id: 'cloud', name: 'Cloud Misconfig', score: 87, status: 'warn', findings: 14, icon: <CloudCog className="w-4 h-4" />, coverage: '3 cloud providers' },
];

interface ThreatEvent {
  id: number;
  type: string;
  source: string;
  target: string;
  severity: 'critical' | 'high' | 'medium' | 'low';
  time: string;
  blocked: boolean;
  icon: React.ReactNode;
}

const THREAT_TYPES = [
  { type: 'DDoS Attack', severity: 'critical' as const, icon: <Activity className="w-3.5 h-3.5" /> },
  { type: 'SQL Injection', severity: 'high' as const, icon: <Database className="w-3.5 h-3.5" /> },
  { type: 'XSS Attempt', severity: 'high' as const, icon: <Bug className="w-3.5 h-3.5" /> },
  { type: 'SSH Brute Force', severity: 'medium' as const, icon: <Server className="w-3.5 h-3.5" /> },
  { type: 'Bot Traffic', severity: 'medium' as const, icon: <BotIcon className="w-3.5 h-3.5" /> },
  { type: 'API Abuse', severity: 'critical' as const, icon: <Globe className="w-3.5 h-3.5" /> },
  { type: 'Ransomware', severity: 'critical' as const, icon: <ShieldAlert className="w-3.5 h-3.5" /> },
  { type: 'Port Scan', severity: 'low' as const, icon: <Wifi className="w-3.5 h-3.5" /> },
];

const SOURCE_COUNTRIES = ['Russia', 'China', 'North Korea', 'Iran', 'Vietnam', 'Brazil', 'India', 'Ukraine'];
const TARGET_COUNTRIES = ['United States', 'India', 'Germany', 'United Kingdom', 'Japan', 'Australia'];

function BotIcon({ className }: { className?: string }) {
  return <Circle className={className} />;
}

function SecurityScore() {
  const { value: score, ref } = useAnimatedCounter({ end: 92, duration: 2000 });

  return (
    <div ref={ref} className="relative w-40 h-40 mx-auto">
      <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
        <circle cx="60" cy="60" r="52" fill="none" strokeWidth="10" className="stroke-white/10" />
        <motion.circle
          cx="60"
          cy="60"
          r="52"
          fill="none"
          strokeWidth="10"
          strokeLinecap="round"
          stroke="url(#scoreGradient)"
          strokeDasharray={2 * Math.PI * 52}
          initial={{ strokeDashoffset: 2 * Math.PI * 52 }}
          animate={{ strokeDashoffset: 2 * Math.PI * 52 * (1 - 92 / 100) }}
          transition={{ duration: 2, ease: 'easeOut' }}
        />
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="50%" stopColor="#3b82f6" />
            <stop offset="100%" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-bold text-foreground">{score}</span>
        <span className="text-xs text-muted-foreground">/ 100</span>
      </div>
    </div>
  );
}

// Global counter for unique threat event IDs (avoids React key collisions)
let threatEventId = 1000;

function generateThreatEvents(): ThreatEvent[] {
  return Array.from({ length: 12 }, () => {
    const threat = THREAT_TYPES[Math.floor(Math.random() * THREAT_TYPES.length)];
    const source = SOURCE_COUNTRIES[Math.floor(Math.random() * SOURCE_COUNTRIES.length)];
    const target = TARGET_COUNTRIES[Math.floor(Math.random() * TARGET_COUNTRIES.length)];
    const now = new Date();
    const minutesAgo = Math.floor(Math.random() * 30) + 1;
    const time = new Date(now.getTime() - minutesAgo * 60000);
    const blocked = Math.random() > 0.15;

    return {
      id: ++threatEventId,
      type: threat.type,
      severity: threat.severity,
      icon: threat.icon,
      source,
      target,
      time: time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      blocked,
    };
  }).sort((a, b) => (a.time < b.time ? 1 : -1));
}

const COUNTRY_POSITIONS: Record<string, { x: number; y: number }> = {
  'United States': { x: 25, y: 32 },
  Russia: { x: 70, y: 22 },
  China: { x: 80, y: 38 },
  'North Korea': { x: 82, y: 36 },
  Iran: { x: 68, y: 40 },
  India: { x: 75, y: 46 },
  Vietnam: { x: 82, y: 52 },
  Brazil: { x: 42, y: 62 },
  Germany: { x: 62, y: 28 },
  'United Kingdom': { x: 58, y: 24 },
  Japan: { x: 85, y: 38 },
  Australia: { x: 85, y: 72 },
  Ukraine: { x: 68, y: 30 },
};

function AttackMap() {
  const [events, setEvents] = useState<ThreatEvent[]>([]);
  const [blockedCount, setBlockedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);

  useEffect(() => {
    setEvents(generateThreatEvents());
    setBlockedCount(Math.floor(Math.random() * 40) + 80);
    setTotalCount(Math.floor(Math.random() * 20) + 100);

    const interval = setInterval(() => {
      setEvents(generateThreatEvents());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const visibleArcs = useMemo(() => {
    return events
      .filter((e) => e.blocked)
      .slice(0, 6)
      .map((event) => {
        const source = COUNTRY_POSITIONS[event.source];
        const target = COUNTRY_POSITIONS[event.target];
        return { ...event, source, target };
      })
      .filter((arc) => arc.source && arc.target);
  }, [events]);

  const severityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return '#ef4444';
      case 'high': return '#f59e0b';
      case 'medium': return '#3b82f6';
      default: return '#71717a';
    }
  };

  return (
    <div className="relative">
      {/* World map background (simplified grid) */}
      <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:40px_40px]" />

      {/* Map frame */}
      <div className="relative border border-white/10 rounded-lg overflow-hidden bg-black/30 h-72">
        {/* Simplified world map representation */}
        <div className="absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 100 50" className="w-full h-full opacity-40">
            {/* Continent shapes (simplified) */}
            <path d="M15,18 Q25,14 32,18 Q36,22 33,27 Q30,30 25,30 Q18,28 15,22 Z" fill="#1e293b" />
            <path d="M55,16 Q65,14 70,20 Q72,26 68,30 Q62,34 55,32 Q50,28 52,22 Q54,18 55,16 Z" fill="#1e293b" />
            <path d="M60,34 Q66,34 70,38 Q72,42 70,46 Q64,48 60,46 Q58,42 60,34 Z" fill="#1e293b" />
            <path d="M32,34 Q38,32 42,35 Q45,39 42,42 Q38,44 33,42 Q30,38 32,34 Z" fill="#1e293b" />
            <path d="M78,22 Q84,20 88,24 Q90,30 86,34 Q82,36 79,32 Q77,27 78,22 Z" fill="#1e293b" />
            <path d="M82,60 Q88,58 92,62 Q93,66 90,68 Q86,70 83,67 Q81,63 82,60 Z" fill="#1e293b" transform="scale(1)" />
          </svg>
        </div>

        {/* Attack arcs */}
        {visibleArcs.map((arc, index) => (
          <motion.div
            key={`${arc.id}-${index}`}
            className="absolute inset-0 pointer-events-none"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <svg viewBox="0 0 100 50" className="w-full h-full" preserveAspectRatio="none">
              <motion.path
                d={`M${arc.source!.x},${arc.source!.y} Q${(arc.source!.x + arc.target!.x) / 2 + 5},${(arc.source!.y + arc.target!.y) / 2 - 10} ${arc.target!.x},${arc.target!.y}`}
                fill="none"
                stroke={severityColor(arc.severity)}
                strokeWidth="0.4"
                strokeDasharray="2,2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }}
                opacity={0.8}
              />
            </svg>
          </motion.div>
        ))}

        {/* Country markers */}
        {Object.entries(COUNTRY_POSITIONS).map(([country, pos]) => (
          <motion.div
            key={country}
            className="absolute w-1.5 h-1.5 bg-red-400 rounded-full glow-red"
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0 }}
            title={country}
          />
        ))}
      </div>

      {/* Attack stats */}
      <div className="grid grid-cols-3 gap-4 mt-4">
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-red-400">{totalCount}</p>
          <p className="text-xs text-muted-foreground">Total Attacks</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-green-400">{blockedCount}</p>
          <p className="text-xs text-muted-foreground">Blocked</p>
        </div>
        <div className="glass rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-blue-400">{totalCount - blockedCount}</p>
          <p className="text-xs text-muted-foreground">Mitigated</p>
        </div>
      </div>
    </div>
  );
}

function ThreatFeed() {
  const [events, setEvents] = useState<ThreatEvent[]>([]);

  useEffect(() => {
    setEvents(generateThreatEvents());

    const interval = setInterval(() => {
      setEvents((prev) => {
        const newEvent = generateThreatEvents()[0];
        return [newEvent, ...prev].slice(0, 8);
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  const severityStyles: Record<string, { badge: string; text: string }> = {
    critical: { badge: 'bg-red-500/20 text-red-400', text: 'text-red-400' },
    high: { badge: 'bg-orange-500/20 text-orange-400', text: 'text-orange-400' },
    medium: { badge: 'bg-blue-500/20 text-blue-400', text: 'text-blue-400' },
    low: { badge: 'bg-gray-500/20 text-gray-400', text: 'text-gray-400' },
  };

  return (
    <div className="glass rounded-2xl p-8">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-400" />
          Live Threat Feed
        </h3>
        <span className="flex items-center gap-1.5 text-xs text-green-400">
          <span className="status-dot status-dot-success" />
          Active
        </span>
      </div>

      <div className="space-y-2 max-h-64 overflow-y-auto pr-2">
        {events.map((event) => (
          <motion.div
            key={event.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/5 border border-white/5"
          >
            <div className={cn('p-1.5 rounded-lg', severityStyles[event.severity].badge)}>
              {event.icon}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">
                {event.type}
                <span className="text-muted-foreground font-normal">
                  {' '}· {event.source} → {event.target}
                </span>
              </p>
              <p className="text-xs text-muted-foreground">{event.time}</p>
            </div>
            <span
              className={cn(
                'text-xs px-2 py-0.5 rounded-full',
                event.blocked
                  ? 'bg-green-500/10 text-green-400'
                  : 'bg-red-500/10 text-red-400'
              )}
            >
              {event.blocked ? 'Blocked' : 'Flagged'}
            </span>
          </motion.div>
        ))}
      </div>

      {/* Attack type legend */}
      <div className="mt-4 flex flex-wrap gap-2">
        {THREAT_TYPES.map((threat) => (
          <span
            key={threat.type}
            className="px-2 py-1 text-xs rounded-lg bg-white/5 border border-white/5 flex items-center gap-1.5"
          >
            {threat.icon}
            {threat.type}
          </span>
        ))}
      </div>

      <p className="mt-4 text-xs text-muted-foreground/50 text-center">
        Simulated threat data for demonstration purposes
      </p>
    </div>
  );
}

export function SecuritySection() {
  return (
    <Section
      id="security"
      title="Security Posture"
      subtitle="Continuous security scanning, threat detection, and compliance monitoring"
    >
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Security Score */}
        <div className="glass rounded-2xl p-8 flex flex-col items-center justify-center">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2 w-full">
            <ShieldCheck className="w-5 h-5 text-green-400" />
            Security Score
          </h3>
          <SecurityScore />
          <div className="mt-6 text-center space-y-2">
            <div className="flex items-center justify-center gap-2">
              <span className="text-sm text-green-400 font-medium">Excellent</span>
              <span className="text-xs text-muted-foreground">↑ 5 pts vs last month</span>
            </div>
            <p className="text-xs text-muted-foreground">
              Top 5% of cloud security postures
            </p>
          </div>

          {/* OWASP Coverage */}
          <div className="w-full mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">OWASP Top 10 Coverage</span>
              <span className="font-mono text-green-400">9/10</span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-green-500 to-emerald-400 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '90%' }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        </div>

        {/* Scan Results */}
        <div className="glass rounded-2xl p-8">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <Scan className="w-5 h-5 text-blue-400" />
            Security Scans
          </h3>

          <div className="space-y-4">
            {SCANS.map((scan, index) => (
              <div key={scan.id}>
                <div className="flex items-center justify-between mb-1.5">
                  <div className="flex items-center gap-2 text-sm">
                    <span
                      className={cn(
                        'p-1 rounded',
                        scan.status === 'pass' && 'bg-green-500/10 text-green-400',
                        scan.status === 'warn' && 'bg-orange-500/10 text-orange-400',
                        scan.status === 'fail' && 'bg-red-500/10 text-red-400'
                      )}
                    >
                      {scan.icon}
                    </span>
                    <span className="font-medium">{scan.name}</span>
                  </div>
                  <span className="text-sm font-mono text-muted-foreground">
                    {scan.findings} findings
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="flex-1 h-1.5 bg-white/10 rounded-full overflow-hidden">
                    <motion.div
                      className={cn(
                        'h-full rounded-full',
                        scan.score >= 90
                          ? 'bg-gradient-to-r from-green-500 to-emerald-400'
                          : 'bg-gradient-to-r from-orange-500 to-amber-400'
                      )}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${scan.score}%` }}
                      transition={{ duration: 1, delay: index * 0.1, ease: 'easeOut' }}
                      viewport={{ once: true }}
                    />
                  </div>
                  <span className="text-xs font-mono text-muted-foreground w-8 text-right">
                    {scan.score}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Compliance */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-sm mb-2">
              <span className="text-muted-foreground">Compliance</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['SOC 2', 'ISO 27001', 'HIPAA', 'PCI-DSS', 'GDPR'].map((standard) => (
                <span
                  key={standard}
                  className="px-2 py-1 text-xs rounded-lg bg-green-500/10 text-green-400 border border-green-500/20"
                >
                  ✓ {standard}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Threat feed */}
        <ThreatFeed />
      </div>
    </Section>
  );
}
