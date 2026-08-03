'use client';

import { lazy, Suspense } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { HeroSection } from '@/components/hero/HeroSection';
import { Footer } from '@/components/layout/Footer';
import { LazySection } from '@/components/effects/LazySection';

/* ------------------------------------------------------------------
 * Lazy-loaded sections — only fetched when scrolled into viewport.
 * Each uses a lightweight Suspense fallback that preserves layout
 * so the page doesn't shift as content arrives.
 * ------------------------------------------------------------------ */

const DashboardSection = lazy(
  () => import('@/components/dashboard/DashboardSection').then(m => ({ default: m.DashboardSection }))
);
const TerminalSection = lazy(
  () => import('@/components/terminal/TerminalSection').then(m => ({ default: m.TerminalSection }))
);
const PipelineSection = lazy(
  () => import('@/components/pipeline/PipelineSection').then(m => ({ default: m.PipelineSection }))
);
const SecuritySection = lazy(
  () => import('@/components/security/SecuritySection').then(m => ({ default: m.SecuritySection }))
);
const SkillsSection = lazy(
  () => import('@/components/skills/SkillsSection').then(m => ({ default: m.SkillsSection }))
);
const ProjectsSection = lazy(
  () => import('@/components/projects/ProjectsSection').then(m => ({ default: m.ProjectsSection }))
);
const ExperienceSection = lazy(
  () => import('@/components/experience/ExperienceSection').then(m => ({ default: m.ExperienceSection }))
);
const CertificationsSection = lazy(
  () => import('@/components/certifications/CertificationsSection').then(m => ({ default: m.CertificationsSection }))
);
const GitHubSection = lazy(
  () => import('@/components/github/GitHubSection').then(m => ({ default: m.GitHubSection }))
);
const ContactSection = lazy(
  () => import('@/components/contact/ContactSection').then(m => ({ default: m.ContactSection }))
);

/** Placeholder skeleton that holds height so the page doesn't jump on load. */
function SectionSkeleton({ height = 600 }: { height?: number }) {
  return (
    <div style={{ height }} className="w-full" aria-hidden="true" />
  );
}

export default function Home() {
  return (
    <main className="relative w-full">
      <Navbar />
      <HeroSection />
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <DashboardSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <TerminalSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <PipelineSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <SecuritySection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <SkillsSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <ProjectsSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <ExperienceSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <CertificationsSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <GitHubSection />
        </Suspense>
      </LazySection>
      <LazySection>
        <Suspense fallback={<SectionSkeleton height={500} />}>
          <ContactSection />
        </Suspense>
      </LazySection>
      <Footer />
    </main>
  );
}
