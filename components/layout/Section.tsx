'use client';

import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Container } from './Container';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
  noHeader?: boolean;
  dark?: boolean;
}

export function Section({
  id,
  title,
  subtitle,
  children,
  className,
  noHeader = false,
  dark = false,
}: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'section relative scroll-mt-20',
        dark && 'bg-gradient-to-b from-black/20 to-transparent',
        className
      )}
    >
      <Container>
        {!noHeader && (
          <div className="section-header animate-fade-in">
            <h2 className="section-title gradient-text">{title}</h2>
            {subtitle && (
              <p className="section-subtitle">{subtitle}</p>
            )}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
