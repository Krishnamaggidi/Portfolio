import { create } from 'zustand';

interface Metric {
  label: string;
  value: number;
  unit?: string;
  trend?: 'up' | 'down' | 'stable';
  trendValue?: string;
}

interface DashboardState {
  metrics: Metric[];
  refreshMetrics: () => void;
  lastRefresh: Date;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  metrics: [
    { label: 'Cloud Health', value: 98, unit: '%', trend: 'up', trendValue: '+2%' },
    { label: 'Deployments', value: 47, unit: 'today', trend: 'up', trendValue: '+3' },
    { label: 'Clusters', value: 12, unit: 'active', trend: 'stable' },
    { label: 'Containers', value: 234, unit: 'running', trend: 'up', trendValue: '+12' },
    { label: 'Pods', value: 867, unit: 'ready', trend: 'up', trendValue: '+5' },
    { label: 'Security Score', value: 92, unit: '/100', trend: 'up', trendValue: '+5' },
    { label: 'CI/CD Health', value: 96, unit: '%', trend: 'stable' },
    { label: 'Uptime', value: 99.99, unit: '%', trend: 'stable' },
  ],
  lastRefresh: new Date(),

  refreshMetrics: () =>
    set((state) => ({
      lastRefresh: new Date(),
      metrics: state.metrics.map((m) => ({
        ...m,
        value: Math.max(0, Math.min(100, m.value + Math.floor(Math.random() * 5) - 2)),
      })),
    })),
}));