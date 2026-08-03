'use client';

import { Mail, ArrowRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { useTypewriter } from '@/hooks/useTypewriter';
import { PROFILE } from '@/data/profile';
import { Container } from '@/components/layout/Container';
import { lazy } from 'react';

const WorldMap = lazy(
  () => import('@/components/globe/WorldMap').then(m => ({ default: m.WorldMap }))
);

function HeroContent() {
  const displayText = useTypewriter(
    [
      'Building Secure Cloud Infrastructure',
      'Automating DevSecOps Pipelines',
      'Securing Kubernetes at Scale',
    ],
    {
      typeSpeed: 50,
      deleteSpeed: 30,
      pauseTime: 2000,
      loop: true,
    }
  );

  return (
    <div className="min-h-screen flex items-center justify-center relative isolate overflow-hidden pt-20">
      {/* Layer 0 — background (always behind every other layer) */}
      <div className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-br from-blue-900/20 via-purple-900/10 to-black/50" />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left Content — layer 10, above every animated effect */}
          <div className="relative z-10 space-y-6 animate-fade-in">
            {/* Name and Roles */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-4">
                <span className="block text-foreground">{PROFILE.name}</span>
                <span className="gradient-text block">DevSecOps Engineer</span>
              </h1>
              <p className="text-lg sm:text-xl text-muted-foreground mt-4">
                {PROFILE.roles.slice(1).join(' • ')}
              </p>
            </div>

            {/* Typewriter Headline */}
            <div className="h-20 sm:h-24">
              <p className="text-2xl sm:text-3xl font-semibold text-foreground">
                {displayText}
                <span className="animate-blink">|</span>
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-xl">
              {PROFILE.summary[0]}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-start gap-5 pt-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 py-3.5 text-foreground/70 font-medium hover:text-foreground transition-colors group"
              >
                View My Work
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 py-3.5 text-foreground/70 font-medium hover:text-foreground transition-colors group"
              >
                Get in Touch
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>

            {/* Social Links */}
            <div className="flex gap-4 pt-12">
              <a
                href={PROFILE.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-primary transition-all group"
                aria-label="GitHub"
              >
                <FaGithub className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={PROFILE.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-primary transition-all group"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                className="p-3 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-primary transition-all group"
                aria-label="Email"
              >
                <Mail className="w-5 h-5 group-hover:scale-110 transition-transform" />
              </a>
            </div>
          </div>

          {/* Right — Global Cloud Infrastructure */}
          <div className="relative z-[2]">
            <WorldMap embedded />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="text-center text-muted-foreground text-sm">
            <p>Scroll to explore</p>
            <div className="w-1 h-4 bg-primary/50 rounded-full mx-auto mt-2 animate-pulse" />
          </div>
        </div>
      </Container>
    </div>
  );
}

export function HeroSection() {
  return (
    <section id="hero" className="relative overflow-hidden">
      <HeroContent />
    </section>
  );
}
