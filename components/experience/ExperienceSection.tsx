'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calendar,
  MapPin,
  ChevronDown,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { EXPERIENCE_DATA } from '@/data/profile';
import type { Experience, ExperienceMetric } from '@/types';
import { useAnimatedCounter } from '@/hooks/useAnimatedCounter';
import { cn } from '@/lib/utils';

/* ------------------------------------------------------------------
 * Accent palette per chapter — preserves the blue/purple/cyan core
 * while letting each milestone have its own identity.
 * ------------------------------------------------------------------ */
const ACCENTS: Record<
  Experience['accent'],
  {
    node: string;
    glow: string;
    text: string;
    chip: string;
    bar: string;
  }
> = {
  blue: {
    node: 'from-blue-500 to-blue-400',
    glow: 'shadow-[0_0_24px_rgba(59,130,246,0.45)]',
    text: 'text-blue-400',
    chip: 'bg-blue-500/10 text-blue-400 border-blue-500/25',
    bar: 'from-blue-500 to-blue-300',
  },
  purple: {
    node: 'from-purple-500 to-violet-400',
    glow: 'shadow-[0_0_24px_rgba(139,92,246,0.45)]',
    text: 'text-purple-400',
    chip: 'bg-purple-500/10 text-purple-400 border-purple-500/25',
    bar: 'from-purple-500 to-purple-300',
  },
  cyan: {
    node: 'from-cyan-500 to-sky-400',
    glow: 'shadow-[0_0_24px_rgba(6,182,212,0.45)]',
    text: 'text-cyan-400',
    chip: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25',
    bar: 'from-cyan-500 to-sky-300',
  },
  emerald: {
    node: 'from-emerald-500 to-teal-400',
    glow: 'shadow-[0_0_24px_rgba(16,185,129,0.45)]',
    text: 'text-emerald-400',
    chip: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25',
    bar: 'from-emerald-500 to-teal-300',
  },
  orange: {
    node: 'from-orange-500 to-amber-400',
    glow: 'shadow-[0_0_24px_rgba(249,115,22,0.45)]',
    text: 'text-orange-400',
    chip: 'bg-orange-500/10 text-orange-400 border-orange-500/25',
    bar: 'from-orange-500 to-amber-300',
  },
};

/* ------------------------------------------------------------------
 * Parse a metric value like "-70%", "99.95%", "120+" into
 * a numeric part (for the animated counter) + a suffix.
 * ------------------------------------------------------------------ */
function parseValue(value: string) {
  const match = value.match(/^(-?\d+(?:\.\d+)?)(.*)$/);
  if (!match) return { num: 0, decimals: 0, suffix: value };
  const raw = match[1];
  return {
    num: parseFloat(raw),
    decimals: raw.includes('.') ? raw.split('.')[1].length : 0,
    suffix: match[2],
  };
}

/* ------------------------------------------------------------------
 * Animated metric — number counts up when the card scrolls into view.
 * ------------------------------------------------------------------ */
function AnimatedMetric({ metric }: { metric: ExperienceMetric }) {
  const { num, decimals, suffix } = parseValue(metric.value);
  const { value, ref } = useAnimatedCounter({
    end: num,
    duration: 1600,
    decimals,
  });

  return (
    <div
      ref={ref}
      className="relative rounded-xl border border-white/10 bg-white/[0.03] px-3 py-3 text-center transition-colors duration-300 hover:border-white/20"
    >
      <p className="text-xl font-bold text-foreground sm:text-2xl">
        {value.toFixed(decimals)}
        <span className="ml-0.5 text-sm text-muted-foreground">{suffix}</span>
      </p>
      <p className="mt-0.5 flex items-center justify-center gap-1 text-[11px] text-muted-foreground">
        {metric.delta === 'down' && (
          <span className="text-green-400" aria-hidden="true">↓</span>
        )}
        {metric.delta === 'up' && (
          <span className="text-cyan-400" aria-hidden="true">↑</span>
        )}
        {metric.label}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------
 * Glowing timeline node — company initials inside a pulsing orb.
 * ------------------------------------------------------------------ */
function MilestoneNode({ milestone }: { milestone: Experience }) {
  const accent = ACCENTS[milestone.accent];

  return (
    <div className="relative flex h-10 w-10 items-center justify-center">
      {/* Pulsing halo */}
      <span
        className={cn(
          'absolute inset-0 animate-ping rounded-full opacity-25 [animation-duration:2.5s]',
          accent.bar
        )}
      />
      <span
        className={cn(
          'absolute -inset-1.5 rounded-full bg-gradient-to-br opacity-20 blur-md',
          accent.node
        )}
      />
      <div
        className={cn(
          'relative flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br text-[11px] font-bold text-white ring-1 ring-white/20',
          accent.node,
          accent.glow
        )}
      >
        {milestone.logo}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------
 * Milestone card — the story of one chapter.
 * ------------------------------------------------------------------ */
function MilestoneCard({ milestone }: { milestone: Experience }) {
  const [expanded, setExpanded] = useState(false);
  const accent = ACCENTS[milestone.accent];

  return (
    <article className="group relative rounded-2xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-sm transition-all duration-300 ease-out hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(99,102,241,0.15)]">
      {/* Accent edge bar */}
      <div
        className={cn(
          'absolute left-0 top-5 h-10 w-1 rounded-full bg-gradient-to-b',
          accent.bar
        )}
      />

      {/* Header */}
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br text-xs font-bold text-white shadow-lg',
            accent.node,
            accent.glow
          )}
        >
          {milestone.logo}
        </div>
        <div className="min-w-0">
          <p
            className={cn(
              'text-[11px] font-semibold uppercase tracking-[0.18em]',
              accent.text
            )}
          >
            {milestone.chapter}
          </p>
          <h3 className="mt-0.5 text-lg font-semibold leading-snug text-foreground">
            {milestone.role}
          </h3>
          <p className="text-sm font-medium text-primary">{milestone.company}</p>
        </div>
      </div>

      {/* Meta */}
      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5" />
          {milestone.period}
        </span>
        <span className="flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5" />
          {milestone.location}
        </span>
        <span className="flex items-center gap-1.5 rounded-full border border-white/10 px-2 py-0.5">
          <span className="status-dot status-dot-success" />
          Full-time
        </span>
      </div>

      {/* Story hook */}
      <p className="mt-4 text-sm italic leading-relaxed text-muted-foreground/90">
        {milestone.tagline}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
        {milestone.description}
      </p>

      {/* Measurable outcomes */}
      <div className="mt-5 grid grid-cols-3 gap-2 sm:gap-3">
        {milestone.metrics.map((metric) => (
          <AnimatedMetric key={metric.label} metric={metric} />
        ))}
      </div>

      {/* Achievements */}
      <ul className="mt-5 space-y-2">
        {milestone.achievements.map((achievement) => (
          <li
            key={achievement}
            className="flex items-start gap-2 text-sm leading-relaxed text-muted-foreground"
          >
            <ArrowUpRight className="mt-1 h-3.5 w-3.5 flex-shrink-0 text-primary" />
            <span>{achievement}</span>
          </li>
        ))}
      </ul>

      {/* Technology stack */}
      <div className="mt-5 flex flex-wrap gap-1.5">
        {milestone.techStack.map((tech) => (
          <span
            key={tech}
            className={cn(
              'rounded-full border px-2.5 py-1 text-[11px] font-medium',
              accent.chip
            )}
          >
            {tech}
          </span>
        ))}
      </div>

      {/* Expandable details */}
      <button
        onClick={() => setExpanded((open) => !open)}
        aria-expanded={expanded}
        className="mt-5 flex items-center gap-1.5 text-sm font-medium text-primary transition-colors duration-200 hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        {expanded ? 'Show less' : 'More about this chapter'}
        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-300',
            expanded && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence initial={false}>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-1">
              {milestone.highlights.map((highlight) => (
                <div
                  key={highlight.title}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-4"
                >
                  <p className="text-sm font-semibold text-foreground">
                    {highlight.title}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                    {highlight.body}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </article>
  );
}

/* ------------------------------------------------------------------
 * ExperienceSection — the full timeline.
 * ------------------------------------------------------------------ */
export function ExperienceSection() {
  return (
    <Section
      id="experience"
      title="Career Journey"
      subtitle="From operations to platform leadership — four chapters of building, automating, and securing cloud infrastructure."
    >
      <div className="relative mx-auto">
        {/* Desktop center line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-1/2 top-0 hidden w-px -translate-x-1/2 bg-gradient-to-b from-primary/40 via-secondary/40 to-transparent lg:block"
        />
        {/* Mobile left line */}
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-5 top-0 w-px bg-gradient-to-b from-primary/40 via-secondary/40 to-transparent lg:hidden"
        />

        {/* Milestones */}
        {EXPERIENCE_DATA.map((milestone, index) => {
          const onLeft = index % 2 === 0;
          return (
            <div
              key={milestone.id}
              className="relative mb-12 last:mb-0 lg:mb-16"
            >
              <div className="grid grid-cols-[2.5rem_1fr] items-start gap-4 lg:grid-cols-[1fr_2.5rem_1fr] lg:gap-x-10">
                {/* Node — mobile col 1, desktop center col 2 */}
                <div className="order-1 flex justify-center pt-1 lg:order-none lg:col-start-2 lg:col-end-3 lg:row-start-1">
                  <MilestoneNode milestone={milestone} />
                </div>

                {/* Card — mobile col 2, desktop alternating col 1/3 */}
                <motion.div
                  className={cn(
                    'order-2 lg:order-none lg:row-start-1',
                    onLeft
                      ? 'lg:col-start-1 lg:col-end-2 lg:pr-8'
                      : 'lg:col-start-3 lg:col-end-4 lg:pl-8'
                  )}
                  initial={{ opacity: 0, y: 24, x: 0 }}
                  whileInView={{ opacity: 1, y: 0, x: 0 }}
                  transition={{
                    duration: 0.6,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  viewport={{ once: true, margin: '-60px' }}
                >
                  <MilestoneCard milestone={milestone} />
                </motion.div>
              </div>
            </div>
          );
        })}

        {/* End CTA — "the journey continues" */}
        <div className="relative mt-10 flex justify-center lg:mt-14">
          <motion.a
            href="#contact"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="group relative z-10 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.04] px-6 py-4 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:bg-primary/10 hover:shadow-[0_12px_40px_rgba(59,130,246,0.2)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            <span className="relative flex h-9 w-9 items-center justify-center">
              <span className="absolute inset-0 animate-ping rounded-full bg-primary/30 [animation-duration:3s]" />
              <Sparkles className="relative h-5 w-5 text-primary" />
            </span>
            <span>
              <span className="block text-sm font-semibold text-foreground">
                The journey continues
              </span>
              <span className="block text-xs text-muted-foreground">
                Let&apos;s write the next chapter together
              </span>
            </span>
          </motion.a>
        </div>
      </div>
    </Section>
  );
}