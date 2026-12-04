import { useEffect, useRef, useState } from 'react';

/**
 * Subscribes to the user's `prefers-reduced-motion: reduce` setting.
 */
export function usePrefersReducedMotion(): boolean {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Manages mount lifecycle so overlays, drawers, and modals play CSS exit
 * transitions before leaving the DOM.
 */
export function useAnimatedMount(isOpen: boolean, exitMs = 180) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const effectiveExitMs = prefersReducedMotion ? Math.min(exitMs, 140) : exitMs;
  const [rendered, setRendered] = useState(isOpen);
  const [visible, setVisible] = useState(isOpen);

  useEffect(() => {
    if (isOpen) {
      setRendered(true);
      const raf = requestAnimationFrame(() => {
        requestAnimationFrame(() => setVisible(true));
      });
      return () => cancelAnimationFrame(raf);
    }

    setVisible(false);
    const timer = window.setTimeout(() => setRendered(false), effectiveExitMs);
    return () => window.clearTimeout(timer);
  }, [isOpen, effectiveExitMs]);

  return { rendered, visible };
}

/**
 * Fires once when an editorial section enters the viewport.
 */
export function useRevealOnce<T extends HTMLElement = HTMLElement>(threshold = 0.12) {
  const prefersReducedMotion = usePrefersReducedMotion();
  const ref = useRef<T | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion) {
      setRevealed(true);
      return;
    }

    const el = ref.current;
    if (!el || revealed) return;

    if (typeof IntersectionObserver === 'undefined') {
      setRevealed(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setRevealed(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold, revealed, prefersReducedMotion]);

  return { ref, revealed };
}
