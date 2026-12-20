'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Lightweight, zero-dependency Lenis-style smooth momentum scroll engine for desktop wheel input.
 * - Damping lerp (~0.095 -> ~1.1s smooth settle)
 * - Syncs cleanly with route changes (resets target & scrolls to top cleanly on navigation)
 * - Automatically bypassed on touch devices, nested scrollable containers, open sheets,
 *   and whenever `prefers-reduced-motion: reduce` is enabled.
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Reset scroll smoothly when navigating to a new route (preserve hash links)
    if (!window.location.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [pathname]);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia?.('(pointer: coarse)').matches;
    if (prefersReduced || isCoarsePointer) return;

    let currentY = window.scrollY;
    let targetY = window.scrollY;
    let rafId: number | null = null;
    let running = false;

    const maxScroll = () =>
      Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

    const canScrollElement = (el: HTMLElement | null, deltaY: number): boolean => {
      let node: HTMLElement | null = el;
      while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node);
        const oy = style.overflowY;
        const isScrollable = (oy === 'auto' || oy === 'scroll') && node.scrollHeight > node.clientHeight + 2;
        if (isScrollable) {
          if (deltaY < 0 && node.scrollTop > 0) return true;
          if (deltaY > 0 && node.scrollTop + node.clientHeight < node.scrollHeight - 1) return true;
        }
        node = node.parentElement;
      }
      return false;
    };

    const tick = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo(0, currentY);
        running = false;
        rafId = null;
        return;
      }
      currentY += diff * 0.1;
      window.scrollTo(0, currentY);
      rafId = window.requestAnimationFrame(tick);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.body.dataset.sheetOpen === 'true') return;
      if (canScrollElement(e.target as HTMLElement | null, e.deltaY)) return;

      // Sync with external jumps (scrollbar drag, anchor click)
      if (!running) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }

      e.preventDefault();
      const clampedDelta = Math.max(-180, Math.min(180, e.deltaY));
      targetY = Math.max(0, Math.min(maxScroll(), targetY + clampedDelta * 1.15));

      if (!running) {
        running = true;
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScrollSync = () => {
      if (!running) {
        currentY = window.scrollY;
        targetY = window.scrollY;
      }
    };

    const onResize = () => {
      targetY = Math.min(targetY, maxScroll());
    };

    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('scroll', onScrollSync, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });

    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('scroll', onScrollSync);
      window.removeEventListener('resize', onResize);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return <>{children}</>;
}
