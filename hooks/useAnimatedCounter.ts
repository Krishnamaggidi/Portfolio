'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { useInView } from 'framer-motion';

interface UseAnimatedCounterOptions {
  end: number;
  start?: number;
  duration?: number;
  decimals?: number;
  delay?: number;
  easing?: (t: number) => number;
}

interface AnimatedCounterResult<T extends HTMLElement> {
  /** The animated value, already rounded to the requested decimals. */
  value: number;
  /**
   * Attach to the element that should trigger the animation on scroll.
   * The counter starts counting up once this element enters the viewport.
   */
  ref: RefObject<T | null>;
}

/**
 * Animates a number from a start value to an end value.
 * Triggers when the returned `ref` element enters the viewport.
 */
export function useAnimatedCounter<T extends HTMLElement = HTMLDivElement>({
  end,
  start = 0,
  duration = 2000,
  decimals = 0,
  delay = 0,
  easing = easeOutExpo,
}: UseAnimatedCounterOptions): AnimatedCounterResult<T> {
  const [value, setValue] = useState(start);
  const ref = useRef<T | null>(null);
  const isInView = useInView(ref, { once: true, margin: '-40px' });
  const animationFrame = useRef<number>(null);

  useEffect(() => {
    if (!isInView) return;

    let startTime: number | null = null;

    const animate = (timestamp: number) => {
      if (startTime === null) {
        startTime = timestamp;
      }

      const elapsed = timestamp - startTime - delay;
      if (elapsed < 0) {
        animationFrame.current = requestAnimationFrame(animate);
        return;
      }

      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = easing(progress);
      const nextValue = start + (end - start) * easedProgress;

      setValue(nextValue);

      if (progress < 1) {
        animationFrame.current = requestAnimationFrame(animate);
      } else {
        setValue(end);
      }
    };

    animationFrame.current = requestAnimationFrame(animate);

    return () => {
      if (animationFrame.current) {
        cancelAnimationFrame(animationFrame.current);
      }
    };
  }, [isInView, end, start, duration, decimals, delay, easing]);

  return { value: Number(value.toFixed(decimals)), ref };
}

function easeOutExpo(t: number): number {
  return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
}

export function easeOutCubic(t: number): number {
  return 1 - Math.pow(1 - t, 3);
}
