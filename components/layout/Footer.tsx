'use client';

import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { PROFILE } from '@/data/profile';
import { Container } from './Container';

export function Footer() {
  const year = new Date().getFullYear();

  const techStack = [
    'AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform',
    'Jenkins', 'GitHub', 'Python', 'Prometheus', 'Grafana', 'SonarQube',
  ];

  const stats = [
    { value: `${PROFILE.stats.yearsExperience}+`, label: 'Years Experience' },
    { value: `${PROFILE.stats.projectsCompleted}+`, label: 'Projects' },
    { value: `${PROFILE.stats.certifications}`, label: 'Certifications' },
    { value: `${PROFILE.stats.cloudPlatforms}`, label: 'Cloud Platforms' },
  ];

  return (
    <footer className="border-t border-white/[0.06] bg-black/30 backdrop-blur-lg">
      <Container className="pt-12 pb-10">
        {/* 3-column grid — top-aligned */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 lg:gap-16 items-start">
          {/* Left — Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-2">
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <span className="text-white font-bold text-sm">K</span>
              </div>
              <div>
                <p className="text-sm font-semibold text-foreground leading-tight">Krishna Maggidi</p>
                <p className="text-[11px] text-muted-foreground">DevSecOps Engineer</p>
              </div>
            </div>
            <p className="text-xs text-muted-foreground leading-relaxed mb-5 max-w-[260px]">
              Building secure cloud infrastructure and automated DevSecOps platforms across AWS, Azure, and GCP.
            </p>
            <div className="flex gap-1.5">
              {[
                { href: PROFILE.socials.github, icon: <FaGithub className="w-4 h-4" />, label: 'GitHub' },
                { href: PROFILE.socials.linkedin, icon: <FaLinkedin className="w-4 h-4" />, label: 'LinkedIn' },
                { href: `mailto:${PROFILE.email}`, icon: <Mail className="w-4 h-4" />, label: 'Email' },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-white/[0.06] bg-white/[0.03] hover:bg-white/[0.08] text-muted-foreground hover:text-foreground transition-all"
                  aria-label={s.label}
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Center — Tech Stack */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Tech Stack
            </p>
            <div className="flex flex-wrap gap-1.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-2 py-1 text-[11px] font-medium rounded-md bg-white/[0.04] text-muted-foreground border border-white/[0.06] hover:border-white/[0.12] hover:text-foreground transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Stats */}
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Quick Stats
            </p>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3">
              {stats.map((s) => (
                <div key={s.label}>
                  <p className="text-2xl font-bold text-foreground">{s.value}</p>
                  <p className="text-[11px] text-muted-foreground">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>

      {/* Bottom bar — thin strip */}
      <div className="border-t border-white/[0.06]">
        <Container className="py-4">
          <div className="flex items-center justify-center text-[11px] text-muted-foreground/50">
            <p>© {year} Krishna Maggidi. All rights reserved.</p>
          </div>
        </Container>
      </div>
    </footer>
  );
}