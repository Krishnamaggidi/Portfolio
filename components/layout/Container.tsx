import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

/**
 * Single source of truth for layout width across the entire portfolio.
 *
 * Backed by the global `.layout-container` class:
 *   width: min(1600px, calc(100vw - 64px))
 *   max-width: 1600px
 *   margin-inline: auto
 *   padding-inline: clamp(24px, 4vw, 64px)
 *
 * The width is viewport-derived, so content can never exceed the visible
 * viewport and stays perfectly centered at any zoom level (50%–200%) and on
 * any monitor — 1080p, 2K, 4K, and ultrawide.
 *
 * Every section, the hero, the navbar, and the footer use this component so
 * all content shares one alignment axis.
 */
export function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn('layout-container', className)}>{children}</div>
  );
}
