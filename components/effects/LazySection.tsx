'use client';

import { type ReactNode, useRef, useState } from 'react';
import { useInView } from 'framer-motion';

/**
 * Renders children only once they enter the viewport.
 * Before intersection the wrapper is an empty 0-height div so the
 * page layout stays stable.  After first render the children stay
 * mounted forever (no mount/unmount on scroll-out) — this is by
 * design so that interactive sections (terminal, globe, etc.) keep
 * their state.
 */
export function LazySection({
  children,
  rootMargin = '200px 0px',
  className,
}: {
  children: ReactNode;
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: rootMargin as any });

  return (
    <div ref={ref} className={className} aria-hidden={!isInView}>
      {isInView ? children : <div className="h-0" />}
    </div>
  );
}
