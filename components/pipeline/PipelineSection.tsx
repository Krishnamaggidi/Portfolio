'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import {
  GitPullRequest,
  Cog,
  FlaskConical,
  Search,
  Shield,
  Box,
  Container,
  FileCode2,
  MapPin,
  Cloud,
  Layers,
  CheckCircle2,
  XCircle,
  Loader2,
  Play,
  Terminal as TerminalIcon,
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Section } from '@/components/layout/Section';
import { cn } from '@/lib/utils';

type StageStatus = 'pending' | 'running' | 'success' | 'failed';

interface PipelineStage {
  id: string;
  name: string;
  description: string;
  icon: React.ReactNode;
  status: StageStatus;
}

const INITIAL_STAGES: PipelineStage[] = [
  { id: 'github', name: 'GitHub', description: 'Source code & PRs', icon: <FaGithub className="w-5 h-5" />, status: 'success' },
  { id: 'pr', name: 'Pull Request', description: 'Code review & merge', icon: <GitPullRequest className="w-5 h-5" />, status: 'success' },
  { id: 'jenkins', name: 'Jenkins', description: 'CI orchestration', icon: <Cog className="w-5 h-5" />, status: 'running' },
  { id: 'tests', name: 'Unit Tests', description: 'Automated testing', icon: <FlaskConical className="w-5 h-5" />, status: 'pending' },
  { id: 'sonarqube', name: 'SonarQube', description: 'Code quality gates', icon: <Search className="w-5 h-5" />, status: 'pending' },
  { id: 'sast', name: 'SAST', description: 'Static analysis', icon: <Shield className="w-5 h-5" />, status: 'pending' },
  { id: 'deps', name: 'Dependency Scan', description: 'SCA vulnerability scan', icon: <Box className="w-5 h-5" />, status: 'pending' },
  { id: 'docker', name: 'Docker Build', description: 'Container image build', icon: <Container className="w-5 h-5" />, status: 'pending' },
  { id: 'containerscan', name: 'Container Scan', description: 'Image vulnerability scan', icon: <Shield className="w-5 h-5" />, status: 'pending' },
  { id: 'tfplan', name: 'Terraform Plan', description: 'Infrastructure plan', icon: <FileCode2 className="w-5 h-5" />, status: 'pending' },
  { id: 'tfapply', name: 'Terraform Apply', description: 'Infrastructure deploy', icon: <MapPin className="w-5 h-5" />, status: 'pending' },
  { id: 'cloud', name: 'AWS · Azure · GCP', description: 'Multi-cloud deploy', icon: <Cloud className="w-5 h-5" />, status: 'pending' },
  { id: 'k8s', name: 'Kubernetes', description: 'Orchestration', icon: <Layers className="w-5 h-5" />, status: 'pending' },
  { id: 'production', name: 'Production', description: 'Live deployment', icon: <CheckCircle2 className="w-5 h-5" />, status: 'pending' },
];

const STAGE_LOG_EXAMPLES: Record<string, string[]> = {
  jenkins: [
    '[Jenkins] Pipeline started for PR #142',
    '[Jenkins] Fetching source from GitHub...',
    '[Jenkins] Checking out commit a1b2c3d',
    '[Jenkins] Building workspace...',
  ],
  tests: [
    '[Unit Tests] Running test suite...',
    '[Unit Tests] 128 tests passed in 4.2s',
    '[Unit Tests] Coverage: 94.8%',
  ],
  sonarqube: [
    '[SonarQube] Analyzing 42 files...',
    '[SonarQube] Code smells: 3 (Quality Gate: PASS)',
    '[SonarQube] Coverage: 94.8% — No new issues',
  ],
  sast: [
    '[SAST] Scanning source for vulnerabilities...',
    '[SAST] 0 critical, 0 high, 2 medium findings',
    '[SAST] Findings within threshold — Gate PASS',
  ],
};

const PIPELINE_LOGS: Record<string, string> = {
  github: 'Pushed to main · Secure Cloud Platform',
  pr: 'PR #142 merged · feat: add IAM policies',
  jenkins: 'Triggered by webhook · branch: main',
  tests: 'All 128 tests passed · coverage 94.8%',
  sonarqube: 'Quality gate passed · 0 new blockers',
  sast: 'Static analysis · 0 critical findings',
  deps: 'Dependency scan · 12 vulnerabilities (all patched)',
  docker: 'Image built · 4.2MB · tag: v1.2.3',
  containerscan: 'Container scan · 0 critical CVEs',
  tfplan: 'Terraform plan · 14 resources to add',
  tfapply: 'Terraform apply · 14 added, 0 changed, 0 destroyed',
  cloud: 'Deployed to AWS us-east-1, Azure East US, GCP us-central1',
  k8s: 'Rolling update · 3 replicas ready',
  production: 'Release v1.2.3 live · 99.99% uptime',
};

function getStatusIcon(status: StageStatus) {
  switch (status) {
    case 'success':
      return <CheckCircle2 className="w-4 h-4 text-green-400" />;
    case 'running':
      return <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />;
    case 'failed':
      return <XCircle className="w-4 h-4 text-red-400" />;
    default:
      return <Play className="w-4 h-4 text-gray-500" />;
  }
}

export function PipelineSection() {
  const [stages, setStages] = useState<PipelineStage[]>(INITIAL_STAGES);
  const [activeStage, setActiveStage] = useState<string | null>('jenkins');
  const [isRunning, setIsRunning] = useState(false);

  const runPipeline = () => {
    setIsRunning(true);
    setStages((prev) => prev.map((s) => ({ ...s, status: 'pending' })));

    let currentIndex = 0;
    const interval = setInterval(() => {
      setStages((prev) =>
        prev.map((s, i) =>
          i === currentIndex ? { ...s, status: 'running' } : s
        )
      );

      if (currentIndex > 0) {
        setStages((prev) =>
          prev.map((s, i) =>
            i === currentIndex - 1 ? { ...s, status: 'success' } : s
          )
        );
      }

      if (currentIndex >= INITIAL_STAGES.length - 1) {
        clearInterval(interval);
        setStages((prev) =>
          prev.map((s, i) =>
            i === INITIAL_STAGES.length - 1 ? { ...s, status: 'success' } : s
          )
        );
        setIsRunning(false);
      }

      currentIndex++;
    }, 600);
  };

  const getLogsForStage = (stageId: string): string[] => {
    return STAGE_LOG_EXAMPLES[stageId] || [PIPELINE_LOGS[stageId] || `[${stageId}] Stage complete`];
  };

  return (
    <Section
      id="pipeline"
      title="DevSecOps Pipeline"
      subtitle="Security gates at every stage — from commit to production"
    >
      {/* Pipeline Controls */}
      <div className="flex flex-col sm:flex-row items-center justify-between mb-8 gap-4">
        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm">
            Main Branch
          </span>
          <span className="px-3 py-1 rounded-lg bg-green-500/10 border border-green-500/20 text-green-400 text-sm">
            PR #142
          </span>
        </div>
        <button
          onClick={runPipeline}
          disabled={isRunning}
          className="inline-flex items-center gap-2 px-6 py-2.5 bg-primary text-white rounded-lg font-medium hover:bg-primary-hover disabled:opacity-50 transition-all"
        >
          <Play className="w-4 h-4" />
          {isRunning ? 'Pipeline Running...' : 'Run Pipeline'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        {/* Pipeline stages — 50% */}
        <div className="glass rounded-2xl p-8">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <GitPullRequest className="w-5 h-5 text-blue-400" />
            Pipeline Stages
          </h3>

          <div className="space-y-1">
            {stages.map((stage, index) => (
              <div key={stage.id}>
                <button
                  onMouseEnter={() => setActiveStage(stage.id)}
                  onClick={() => setActiveStage(stage.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all',
                    activeStage === stage.id
                      ? 'bg-blue-500/10 border border-blue-500/30'
                      : 'hover:bg-white/5 border border-transparent'
                  )}
                >
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center',
                      stage.status === 'success' && 'bg-green-500/20 text-green-400',
                      stage.status === 'running' && 'bg-blue-500/20 text-blue-400',
                      stage.status === 'failed' && 'bg-red-500/20 text-red-400',
                      stage.status === 'pending' && 'bg-white/5 text-muted-foreground'
                    )}
                  >
                    {stage.icon}
                  </div>

                  <div className="flex-1 text-left">
                    <p className="text-sm font-medium">{stage.name}</p>
                    <p className="text-xs text-muted-foreground">{stage.description}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    {getStatusIcon(stage.status)}
                    <span
                      className={cn(
                        'text-xs px-2 py-0.5 rounded-full',
                        stage.status === 'success' && 'bg-green-500/10 text-green-400',
                        stage.status === 'running' && 'bg-blue-500/10 text-blue-400',
                        stage.status === 'failed' && 'bg-red-500/10 text-red-400',
                        stage.status === 'pending' && 'bg-white/5 text-muted-foreground'
                      )}
                    >
                      {stage.status}
                    </span>
                  </div>
                </button>

                {/* Connector arrow */}
                {index < stages.length - 1 && (
                  <div className="flex justify-center py-1">
                    <div
                      className={cn(
                        'w-px h-4',
                        stages[index + 1].status === 'pending' ? 'bg-white/10' : 'bg-green-500/40'
                      )}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Pipeline logs */}
        <div className="glass rounded-2xl p-8">
          <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
            <TerminalIcon className="w-5 h-5 text-purple-400" />
            Pipeline Logs
          </h3>

          <div className="bg-black/60 rounded-lg p-4 font-mono text-xs leading-relaxed space-y-2 max-h-[500px] overflow-y-auto">
            {activeStage && (
              <>
                <div className="text-green-400">
                  $ jenkins build --pipeline {activeStage}
                </div>
                {getLogsForStage(activeStage).map((log, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.15 }}
                    className="text-gray-400"
                  >
                    {log}
                  </motion.div>
                ))}
                <div className="text-green-400">
                  ✓ Pipeline stage completed successfully
                </div>
              </>
            )}
          </div>

          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Overall Progress</span>
              <span className="font-mono text-blue-400">
                {Math.round(
                  (stages.filter((s) => s.status === 'success').length / stages.length) * 100
                )}
                %
              </span>
            </div>
            <div className="h-2 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-500"
                style={{
                  width: `${
                    (stages.filter((s) => s.status === 'success').length / stages.length) * 100
                  }%`,
                }}
              />
            </div>
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span>
                {stages.filter((s) => s.status === 'success').length}/{stages.length} stages
              </span>
              <span>Est. 3m 45s</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}