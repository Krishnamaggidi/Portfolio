'use client';

import { useState, useRef, useEffect } from 'react';
import { Terminal as TerminalIcon, X, ChevronDown, Copy } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { PROFILE } from '@/data/profile';
import { cn } from '@/lib/utils';

interface TerminalLine {
  type: 'command' | 'output' | 'error' | 'success' | 'info' | 'blank';
  content: string;
}

const COMMANDS = [
  'help',
  'about',
  'skills',
  'experience',
  'projects',
  'contact',
  'resume',
  'architecture',
  'pipeline',
  'security',
  'github',
  'whoami',
  'history',
  'clear',
  'sudo hire krishna',
  'fortune',
  'neofetch',
] as const;

type CommandName = (typeof COMMANDS)[number];

const ASCII_LOGO = `╔══════════════════════════════════════════════╗
║   ██╗  ██╗██████╗ ██╗███████╗██╗  ██╗███╗   ██╗ █████╗   ║
║   ██║ ██╔╝██╔══██╗██║██╔════╝██║  ██║████╗  ██║██╔══██╗  ║
║   █████╔╝ ██████╔╝██║███████╗███████║██╔██╗ ██║███████║  ║
║   ██╔═██╗ ██╔══██╗██║╚════██║██╔══██║██║╚██╗██║██╔══██║  ║
║   ██║  ██╗██║  ██║██║███████║██║  ██║██║ ╚████║██║  ██║  ║
║   ╚═╝  ╚═╝╚═╝  ╚═╝╚═╝╚══════╝╚═╝  ╚═╝╚═╝  ╚═══╝╚═╝  ╚═╝  ║
╚══════════════════════════════════════════════╝`;

const HELP_TEXT = `Available commands:
  about        - About Krishna Maggidi
  skills       - View technical skills
  experience   - View work experience
  projects     - View featured projects
  contact      - Get contact information
  resume       - Download resume
  architecture - View cloud architecture
  pipeline     - View DevSecOps pipeline
  security     - View security tools
  github       - View GitHub profile
  whoami       - Display user information
  history      - Show command history
  clear        - Clear the terminal
  sudo hire krishna - Get hired (try it!)
  fortune      - Random wisdom
  neofetch     - System information`;

export function TerminalSection() {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'info', content: ASCII_LOGO },
    { type: 'output', content: 'Welcome to the Secure Terminal' },
    { type: 'output', content: 'Type "help" to see available commands.' },
    { type: 'blank', content: '' },
  ]);
  const [input, setInput] = useState('');
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const outputRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (outputRef.current) {
      outputRef.current.scrollTop = outputRef.current.scrollHeight;
    }
  }, [lines]);

  const handleCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    const promptLine: TerminalLine = {
      type: 'command',
      content: `krishna@cloud:~$ ${raw}`,
    };

    const newLines: TerminalLine[] = [promptLine];

    switch (cmd) {
      case 'help':
        newLines.push(
          ...HELP_TEXT.split('\n').map((line): TerminalLine => ({
            type: 'output',
            content: line,
          }))
        );
        break;

      case 'about':
        newLines.push(
          { type: 'output', content: `${PROFILE.name} - DevSecOps Engineer` },
          { type: 'output', content: PROFILE.tagline },
          { type: 'blank', content: '' },
          { type: 'output', content: `📍 ${PROFILE.location}` },
          { type: 'output', content: `📧 ${PROFILE.email}` }
        );
        break;

      case 'skills':
        newLines.push(
          ...SKILLS_OUTPUT.map((line): TerminalLine => ({
            type: 'output',
            content: line,
          }))
        );
        break;

      case 'experience':
        newLines.push(
          ...EXPERIENCE_OUTPUT.map((line): TerminalLine => ({
            type: 'output',
            content: line,
          }))
        );
        break;

      case 'projects':
        newLines.push(
          ...PROJECTS_OUTPUT.map((line): TerminalLine => ({
            type: 'output',
            content: line,
          }))
        );
        break;

      case 'contact':
        newLines.push(
          { type: 'output', content: 'Contact Krishna:' },
          { type: 'blank', content: '' },
          { type: 'output', content: `📧 Email: ${PROFILE.email}` },
          { type: 'output', content: `🌐 LinkedIn: ${PROFILE.socials.linkedin}` },
          { type: 'output', content: `🐙 GitHub: ${PROFILE.socials.github}` }
        );
        break;

      case 'resume':
        newLines.push(
          { type: 'success', content: 'Opening resume...' },
          { type: 'output', content: 'Check the navigation bar to download.' }
        );
        break;

      case 'architecture':
        newLines.push(
          { type: 'output', content: 'Cloud Architecture Overview:' },
          { type: 'blank', content: '' },
          { type: 'output', content: 'AWS + Azure + GCP Multi-Cloud' },
          { type: 'output', content: '└─ VPC/VNet networking with hub-spoke model' },
          { type: 'output', content: '└─ EKS / AKS / GKE Kubernetes clusters' },
          { type: 'output', content: '└─ Managed databases & storage layers' },
          { type: 'output', content: '└─ CDN & edge caching' },
          { type: 'output', content: 'Scroll to the Architecture section for an interactive view.' }
        );
        break;

      case 'pipeline':
        newLines.push(
          { type: 'output', content: 'DevSecOps Pipeline:' },
          { type: 'blank', content: '' },
          { type: 'output', content: 'GitHub → CI → Build → Test → SAST → Docker → Scan → Terraform → Deploy' },
          { type: 'output', content: 'Each stage includes security checks and automated gate approvals.' }
        );
        break;

      case 'security':
        newLines.push(
          { type: 'output', content: 'Security Stack:' },
          { type: 'blank', content: '' },
          { type: 'output', content: '• SAST: SonarQube' },
          { type: 'output', content: '• SCA: Snyk' },
          { type: 'output', content: '• Container: Trivy' },
          { type: 'output', content: '• Cloud: Prisma Cloud' },
          { type: 'output', content: '• Infrastructure: Checkov' },
          { type: 'output', content: '• Secrets: TruffleHog' },
          { type: 'output', content: 'All scans run in CI before deployment.' }
        );
        break;

      case 'github':
        newLines.push(
          { type: 'output', content: `GitHub: ${PROFILE.socials.github}` },
          { type: 'output', content: 'Check out the GitHub section for contribution stats.' }
        );
        break;

      case 'whoami':
        newLines.push(
          { type: 'output', content: PROFILE.name },
          { type: 'output', content: 'DevSecOps Engineer' },
          { type: 'output', content: 'Cloud Engineer' },
          { type: 'output', content: 'Cloud Security Enthusiast' }
        );
        break;

      case 'history':
        if (commandHistory.length === 0) {
          newLines.push({ type: 'info', content: 'No commands in history yet.' });
        } else {
          commandHistory.forEach((command, index) => {
            newLines.push({
              type: 'output',
              content: `${index + 1}  ${command}`,
            });
          });
        }
        break;

      case 'clear':
        setLines([]);
        return;

      case 'sudo hire krishna':
        newLines.push(
          { type: 'success', content: '✔ Access granted! Krishna is ready to join your team.' },
          { type: 'output', content: `📧 Email Krishna at: ${PROFILE.email}` },
          { type: 'output', content: "Best decision you'll make today! 🚀" }
        );
        break;

      case 'fortune':
        newLines.push(
          ...FORTUNES[Math.floor(Math.random() * FORTUNES.length)].map((line): TerminalLine => ({
            type: 'output',
            content: line,
          }))
        );
        break;

      case 'neofetch':
        newLines.push(
          { type: 'info', content: '                    ██████    ' },
          { type: 'info', content: '                    ████████  ' },
          { type: 'info', content: 'krishna@cloud       ██    ██  ' },
          { type: 'info', content: '-----------------   ██    ██  ' },
          { type: 'output', content: 'OS: Cloud SOC v1.0' },
          { type: 'output', content: 'Shell: bash 5.2' },
          { type: 'output', content: 'CPU: AWS Graviton (8 vCPU)' },
          { type: 'output', content: 'Memory: 32GB EKS Node' },
          { type: 'output', content: 'Uptime: 365 days' }
        );
        break;

      case '':
        break;

      default:
        newLines.push({
          type: 'error',
          content: `zsh: command not found: ${cmd} — Type "help" for available commands`,
        });
    }

    setLines((prev) => [...prev, ...newLines]);
    setCommandHistory((prev) => [...prev, raw]);
    setHistoryIndex(-1);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleCommand(input);
      setInput('');
      setSuggestions([]);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const nextIndex = historyIndex === -1 ? commandHistory.length - 1 : Math.max(0, historyIndex - 1);
      if (commandHistory[nextIndex]) {
        setHistoryIndex(nextIndex);
        setInput(commandHistory[nextIndex]);
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const nextIndex = historyIndex === -1 ? -1 : Math.min(commandHistory.length - 1, historyIndex + 1);
      setHistoryIndex(nextIndex);
      setInput(nextIndex >= 0 ? commandHistory[nextIndex] : '');
    } else if (e.key === 'Tab') {
      e.preventDefault();
      const matches = COMMANDS.filter((cmd) => cmd.startsWith(input.toLowerCase()));
      if (matches.length === 1) {
        setInput(matches[0]);
        setSuggestions([]);
      } else if (matches.length > 1) {
        setSuggestions(matches);
      }
    }
  };

  const handleInputChange = (value: string) => {
    setInput(value);
    if (value.trim()) {
      const matches = COMMANDS.filter((cmd) => cmd.startsWith(value.toLowerCase()));
      setSuggestions(matches.length <= 5 ? matches : matches.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  };

  return (
    <Section
      id="terminal"
      title="Interactive Terminal"
      subtitle="Try these commands: help, about, skills, sudo hire krishna, neofetch"
      noHeader
    >
      <div className="flex justify-center">
        <div className="w-full max-w-3xl">
        <div className="rounded-xl overflow-hidden border border-white/10 bg-black/90 shadow-2xl shadow-purple-500/10">
          {/* Terminal header */}
          <div className="flex items-center justify-between px-4 py-3 bg-zinc-900 border-b border-white/10">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500" />
              <span className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <TerminalIcon className="w-3.5 h-3.5" />
              krishna@cloud — bash
            </div>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 rounded hover:bg-white/10 transition-colors"
              aria-label="Toggle terminal"
            >
              {isCollapsed ? (
                <ChevronDown className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4 rotate-180 transition-transform" />
              )}
            </button>
          </div>

          {/* Terminal body */}
          {!isCollapsed && (
            <div
              ref={outputRef}
              className="h-96 overflow-auto p-4 font-mono text-sm leading-relaxed"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line, index) => (
                <div
                  key={index}
                  className={cn(
                    'whitespace-pre-wrap',
                    line.type === 'command' && 'text-green-400',
                    line.type === 'output' && 'text-gray-300',
                    line.type === 'error' && 'text-red-400',
                    line.type === 'success' && 'text-green-400 font-semibold',
                    line.type === 'info' && 'text-purple-400',
                    line.type === 'blank' && 'h-3'
                  )}
                >
                  {line.content}
                </div>
              ))}

              {/* Input line */}
              <div className="flex items-center gap-2 mt-2">
                <span className="text-green-400">krishna@cloud:~$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => handleInputChange(e.target.value)}
                  onKeyDown={handleKeyDown}
                  className="flex-1 bg-transparent outline-none text-gray-100 placeholder-gray-500"
                  placeholder="Type a command..."
                  aria-label="Terminal input"
                  autoComplete="off"
                  autoCapitalize="off"
                  spellCheck={false}
                />
                <span className="w-2 h-5 bg-green-400 animate-blink" />
              </div>

              {/* Autocomplete suggestions */}
              {suggestions.length > 0 && (
                <div className="mt-2 flex flex-wrap gap-2">
                  {suggestions.map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => {
                        setInput(suggestion);
                        inputRef.current?.focus();
                      }}
                      className="px-2 py-0.5 text-xs rounded bg-purple-500/10 text-purple-300 hover:bg-purple-500/20 transition-colors"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        <p className="mt-4 text-center text-xs text-muted-foreground">
          Tip: Use ↑/↓ for command history, Tab for autocomplete
        </p>
      </div>
      </div>
    </Section>
  );
}

const SKILLS_OUTPUT = [
  'Technical Skills:',
  '',
  '☁️  Cloud Platforms:',
  '  ├─ AWS — EC2, VPC, S3, RDS, EKS, Lambda, CloudWatch',
  '  ├─ Azure — VNet, AKS, App Service, Entra ID',
  '  └─ GCP — VPC, GKE, Cloud Run, BigQuery',
  '',
  '🛠  DevOps & Automation:',
  '  ├─ Terraform, Ansible, CloudFormation, ARM',
  '  ├─ Docker, Kubernetes, Helm, ArgoCD, Istio',
  '  └─ Jenkins, GitHub Actions, GitLab CI, Argo',
  '',
  '🔐  Security:',
  '  ├─ SonarQube, Snyk, Trivy, Checkov',
  '  ├─ OWASP, SAST/DAST, Secrets scanning',
  '  └─ Prisma Cloud, AWS Security Hub, Defender',
  '',
  '📊  Monitoring:',
  '  ├─ Prometheus, Grafana, Datadog',
  '  └─ ELK Stack, OpenTelemetry, CloudWatch',
];

const EXPERIENCE_OUTPUT = [
  'Work Experience:',
  '',
  '🏢  Senior DevSecOps Engineer — Current',
  '  └─ Secure CI/CD, Terraform IaC, Kubernetes, cloud security',
  '',
  '🏢  Cloud Engineer — Previous',
  '  └─ AWS/Azure infra, monitoring, cost optimization',
  '',
  'Type "projects" to see featured work.',
];

const PROJECTS_OUTPUT = [
  'Featured Projects:',
  '',
  '1.  Secure Cloud Platform',
  '    └─ Multi-cloud IaC with security guardrails',
  '2.  Kubernetes CI/CD Pipeline',
  '    └─ GitOps deployments with ArgoCD & Helm',
  '3.  Cloud Security Posture Dashboard',
  '    └─ Real-time CSPM across 3 providers',
  '',
  'Check the Projects section for details.',
];

const FORTUNES: string[][] = [
  [
    '"The cloud is not a place. It is a way of thinking."',
    '— Unknown',
  ],
  [
    '"Automate everything that can be automated."',
    '— Every good DevOps engineer',
  ],
  [
    '"Security is not a product, but a process."',
    '— Bruce Schneier',
  ],
  [
    '"In the middle of difficulty lies opportunity."',
    '— Albert Einstein',
  ],
  [
    '"Culture eats strategy for breakfast."',
    '— Peter Drucker',
  ],
];