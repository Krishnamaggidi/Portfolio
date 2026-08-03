'use client';

import { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Cloud,
  Server,
  Rocket,
  Box,
  Layers,
  Container,
  Shield,
  Activity,
  Timer,
  GitBranch,
} from 'lucide-react';
import { useDashboardStore } from '@/stores/useDashboardStore';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { Section } from '@/components/layout/Section';
import { cn } from '@/lib/utils';

const ICONS = {
  Cloud,
  Server,
  Rocket,
  Box,
  Layers,
  Container,
  Shield,
  Activity,
  Timer,
  GitBranch,
} as const;

const MetricCard = memo(function MetricCard({
  label,
  value,
  unit,
  trend,
  trendValue,
  iconKey,
  color,
  delay,
}: {
  label: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
  iconKey: keyof typeof ICONS;
  color: string;
  delay: number;
}) {
  const Icon = ICONS[iconKey];
  const { value: animatedValue, ref } = useAnimatedCounter({
    end: value,
    duration: 2000,
    delay,
  });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="card group relative overflow-hidden hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
    >
      {/* Background glow */}
      <div
        className={cn(
          'absolute -top-8 -right-8 w-24 h-24 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500',
          color
        )}
      />

      <div className="relative flex items-start justify-between">
        <div className="space-y-3">
          <p className="text-sm text-muted-foreground font-medium">{label}</p>
          <div className="flex items-baseline gap-1">
            <span className="text-3xl font-bold text-foreground">
              {animatedValue}
              {unit && <span className="text-lg text-muted-foreground ml-1">{unit}</span>}
            </span>
          </div>
        </div>
        <div
          className={cn(
            'p-3 rounded-xl bg-gradient-to-br text-white shadow-lg',
            color
          )}
        >
          <Icon className="w-5 h-5" />
        </div>
      </div>

      {/* Trend indicator */}
      {trend && (
        <div className="relative mt-4 flex items-center gap-2">
          <span
            className={cn(
              'text-xs font-medium px-2 py-0.5 rounded-full',
              trend === 'up' && 'bg-green-500/10 text-green-400',
              trend === 'down' && 'bg-red-500/10 text-red-400',
              trend === 'stable' && 'bg-white/10 text-muted-foreground'
            )}
          >
            {trend === 'up' && '↑'}
            {trend === 'down' && '↓'}
            {trend === 'stable' && '→'}
            {trendValue && ` ${trendValue}`}
          </span>
          <span className="text-xs text-muted-foreground">
            {trend === 'stable' ? 'Stable' : 'vs last week'}
          </span>
        </div>
      )}
    </motion.div>
  );
});
const METRICS: {
  id: string;
  label: string;
  value: number;
  unit?: string;
  trend: 'up' | 'down' | 'stable';
  trendValue?: string;
  icon: keyof typeof ICONS;
  color: string;
}[] = [
  {
    id: 'health',
    label: 'Cloud Health',
    value: 98,
    unit: '%',
    trend: 'up',
    trendValue: '+2%',
    icon: 'Cloud',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    id: 'deployments',
    label: 'Deployments',
    value: 47,
    unit: 'today',
    trend: 'up',
    trendValue: '+3',
    icon: 'Rocket',
    color: 'from-purple-500 to-pink-500',
  },
  {
    id: 'clusters',
    label: 'Clusters',
    value: 12,
    unit: 'active',
    trend: 'stable',
    icon: 'Server',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    id: 'containers',
    label: 'Containers',
    value: 234,
    unit: 'running',
    trend: 'up',
    trendValue: '+12',
    icon: 'Container',
    color: 'from-orange-500 to-amber-400',
  },
  {
    id: 'pods',
    label: 'Pods',
    value: 867,
    unit: 'ready',
    trend: 'up',
    trendValue: '+5',
    icon: 'Box',
    color: 'from-sky-500 to-blue-400',
  },
  {
    id: 'security',
    label: 'Security Score',
    value: 92,
    unit: '/100',
    trend: 'up',
    trendValue: '+5',
    icon: 'Shield',
    color: 'from-red-500 to-rose-400',
  },
  {
    id: 'cicd',
    label: 'CI/CD Health',
    value: 96,
    unit: '%',
    trend: 'stable',
    icon: 'GitBranch',
    color: 'from-indigo-500 to-violet-400',
  },
  {
    id: 'uptime',
    label: 'Availability',
    value: 99.99,
    unit: '%',
    trend: 'stable',
    icon: 'Timer',
    color: 'from-cyan-500 to-teal-400',
  },
];

export function DashboardSection() {
  const { lastRefresh } = useDashboardStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <Section
      id="dashboard"
      title="Cloud Operations"
      subtitle="Live monitoring of my cloud infrastructure, pipelines, and security posture"
    >
      {/* Header status bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <span className="status-dot status-dot-success" />
          All systems operational
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5" />
            Last refreshed: {mounted ? lastRefresh.toLocaleTimeString() : '--:--:--'}
          </span>
          <span className="px-2 py-1 rounded bg-white/5 border border-white/10">
            LIVE
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {METRICS.map((metric, index) => (
          <MetricCard
            key={metric.id}
            label={metric.label}
            value={metric.value}
            unit={metric.unit}
            trend={metric.trend}
            trendValue={metric.trendValue}
            iconKey={metric.icon}
            color={metric.color}
            delay={index * 0.05}
          />
        ))}
      </div>
    </Section>
  );
}