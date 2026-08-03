'use client';

import { memo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Star,
  GitFork,
  GitCommit,
  Users,
  BookMarked,
  Flame,
  ExternalLink,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '@/components/layout/Section';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

interface Repo {
  id: string;
  name: string;
  description: string;
  language: string;
  languageColor: string;
  stars: number;
  forks: number;
  url: string;
}

const PINNED_REPOS: Repo[] = [
  {
    id: 'secure-cloud',
    name: 'secure-cloud-platform',
    description: 'Enterprise multi-cloud IaC with automated security guardrails',
    language: 'HCL',
    languageColor: '#844FBA',
    stars: 128,
    forks: 34,
    url: 'https://github.com/krishnamaggidi/secure-cloud-platform',
  },
  {
    id: 'k8s-pipeline',
    name: 'kubernetes-pipeline',
    description: 'GitOps CI/CD for Kubernetes with security gates',
    language: 'Go',
    languageColor: '#00ADD8',
    stars: 96,
    forks: 28,
    url: 'https://github.com/krishnamaggidi/kubernetes-pipeline',
  },
  {
    id: 'cspm',
    name: 'cloud-security-dashboard',
    description: 'Real-time CSPM across AWS, Azure, and GCP',
    language: 'TypeScript',
    languageColor: '#3178c6',
    stars: 74,
    forks: 19,
    url: 'https://github.com/krishnamaggidi/cloud-security-dashboard',
  },
  {
    id: 'terraform-modules',
    name: 'terraform-modules',
    description: 'Reusable, security-hardened Terraform modules',
    language: 'HCL',
    languageColor: '#844FBA',
    stars: 52,
    forks: 16,
    url: 'https://github.com/krishnamaggidi/terraform-modules',
  },
];

const LANGUAGES = [
  { name: 'HCL', percentage: 38, color: '#844FBA' },
  { name: 'Python', percentage: 26, color: '#3572A5' },
  { name: 'TypeScript', percentage: 18, color: '#3178c6' },
  { name: 'Go', percentage: 12, color: '#00ADD8' },
  { name: 'Shell', percentage: 6, color: '#89e051' },
];

const RECENT_COMMITS = [
  { message: 'feat: add IAM policy enforcement module', repo: 'secure-cloud-platform', time: '2h ago' },
  { message: 'fix: resolve Helm chart ingress annotation', repo: 'kubernetes-pipeline', time: '5h ago' },
  { message: 'docs: update CSPM dashboard architecture', repo: 'cloud-security-dashboard', time: '1d ago' },
  { message: 'chore: bump Trivy scanner to v0.48', repo: 'secure-cloud-platform', time: '2d ago' },
  { message: 'feat: add OPA policy for S3 public access', repo: 'terraform-modules', time: '3d ago' },
];

const ContributionGraph = memo(function ContributionGraph() {
  const weeks = 26;
  const days = 7;

  const getIntensity = (week: number, day: number) => {
    const seed = (week * 7 + day) * 9301 + 49297;
    const rand = (seed % 233280) / 233280;
    if (rand < 0.45) return 0;
    if (rand < 0.7) return 1;
    if (rand < 0.85) return 2;
    if (rand < 0.95) return 3;
    return 4;
  };

  const intensityColors = [
    'bg-white/[0.06]',
    'bg-emerald-900/60',
    'bg-emerald-700/70',
    'bg-emerald-500/80',
    'bg-emerald-400',
  ];

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <p className="text-sm text-muted-foreground">2,347 contributions in the last year</p>
        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          Less
          {intensityColors.map((color, i) => (
            <span key={i} className={cn('w-3 h-3 rounded-sm', color)} />
          ))}
          More
        </div>
      </div>
      <div className="flex gap-1 overflow-x-auto pb-2">
        {Array.from({ length: weeks }, (_, week) => (
          <div key={week} className="flex flex-col gap-1">
            {Array.from({ length: days }, (_, day) => (
              <div
                key={day}
                className={cn(
                  'w-3 h-3 rounded-sm transition-colors',
                  intensityColors[getIntensity(week, day)]
                )}
              />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
});

const AnimatedStat = memo(function AnimatedStat({
  value,
  label,
  icon,
  delay = 0,
}: {
  value: number;
  label: string;
  icon: React.ReactNode;
  delay?: number;
}) {
  const { value: animated, ref } = useAnimatedCounter({
    end: value,
    duration: 1800,
    delay,
  });

  return (
    <div ref={ref} className="text-center">
      <div className="text-2xl font-bold text-foreground mb-1">{animated.toLocaleString()}</div>
      <div className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
        {icon}
        {label}
      </div>
    </div>
  );
});

export function GitHubSection() {
  const [isLive, setIsLive] = useState(false);

  return (
    <Section
      id="github"
      title="GitHub Command Center"
      subtitle="Open-source work, contributions, and project activity"
    >
      {/* Live badge toggle */}
      <div className="flex items-center justify-end mb-6">
        <button
          onClick={() => setIsLive(!isLive)}
          className="flex items-center gap-2 text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 transition-colors"
        >
          <span className={cn('status-dot', isLive ? 'status-dot-success' : 'bg-white/20')} />
          {isLive ? 'Live GitHub API' : 'Simulated data'}
        </button>
      </div>

      {/* Stats row */}
      <div className="glass rounded-2xl p-8 mb-6">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-6">
          <AnimatedStat value={350} label="Stars" icon={<Star className="w-3 h-3 text-yellow-400" />} />
          <AnimatedStat value={97} label="Forks" icon={<GitFork className="w-3 h-3 text-blue-400" />} />
          <AnimatedStat value={2347} label="Contributions" icon={<GitCommit className="w-3 h-3 text-green-400" />} />
          <AnimatedStat value={42} label="Repos" icon={<BookMarked className="w-3 h-3 text-purple-400" />} />
          <AnimatedStat value={128} label="Followers" icon={<Users className="w-3 h-3 text-cyan-400" />} />
          <AnimatedStat value={67} label="Day Streak" icon={<Flame className="w-3 h-3 text-orange-400" />} />
          <AnimatedStat value={256} label="PRs Merged" icon={<GitFork className="w-3 h-3 text-pink-400" />} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Contribution graph + languages */}
        <div className="lg:col-span-2 space-y-6">
          {/* Contribution graph */}
          <div className="glass rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <GitCommit className="w-4 h-4 text-green-400" />
                Contributions
              </h3>
              <span className="text-xs text-muted-foreground font-mono">2025–2026</span>
            </div>
            <ContributionGraph />
          </div>

          {/* Pinned repos */}
          <div className="glass rounded-2xl p-8">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <BookMarked className="w-4 h-4 text-purple-400" />
                Pinned Repositories
              </h3>
              <a
                href="https://github.com/krishnamaggidi"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-primary hover:gap-2.5 transition-all"
              >
                <FaGithub className="w-3.5 h-3.5" />
                View Profile
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PINNED_REPOS.map((repo, index) => (
                <motion.a
                  key={repo.id}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="group p-4 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 transition-all block"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <FaGithub className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm font-medium text-primary group-hover:underline">
                      {repo.name}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3 line-clamp-2">
                    {repo.description}
                  </p>
                  <div className="flex items-center gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: repo.languageColor }} />
                      {repo.language}
                    </span>
                    <span className="flex items-center gap-1">
                      <Star className="w-3 h-3" />
                      {repo.stars}
                    </span>
                    <span className="flex items-center gap-1">
                      <GitFork className="w-3 h-3" />
                      {repo.forks}
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Languages + commits */}
        <div className="space-y-6">
          {/* Languages */}
          <div className="glass rounded-2xl p-8">
            <h3 className="font-semibold mb-4">Languages</h3>
            <div className="flex h-3 rounded-full overflow-hidden mb-4">
              {LANGUAGES.map((lang) => (
                <div
                  key={lang.name}
                  className="h-full"
                  style={{
                    width: `${lang.percentage}%`,
                    backgroundColor: lang.color,
                  }}
                />
              ))}
            </div>
            <div className="space-y-2">
              {LANGUAGES.map((lang) => (
                <div key={lang.name} className="flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 text-muted-foreground">
                    <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
                    {lang.name}
                  </span>
                  <span className="font-mono text-xs">{lang.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent commits */}
          <div className="glass rounded-2xl p-8">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <GitCommit className="w-4 h-4 text-green-400" />
              Recent Commits
            </h3>
            <div className="space-y-3">
              {RECENT_COMMITS.map((commit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="mt-1 w-2 h-2 rounded-full bg-green-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground truncate">{commit.message}</p>
                    <p className="text-[10px] text-muted-foreground/50 mt-0.5">
                      {commit.repo} · {commit.time}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}