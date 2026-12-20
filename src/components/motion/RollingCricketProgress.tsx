'use client';

import { useEffect, useRef } from 'react';
import { CricketBallIcon } from '@/components/cricket/CricketAnimations';

/**
 * Slim top scroll progress track with a stitched leather cricket ball that rolls
 * across the top edge (translateX + rotate(progress * 720deg)) as the user scrolls.
 * Positioned neatly at top-0 (below RouteProgressBar z-index) and hidden on reduced motion.
 */
export default function RollingCricketProgress() {
  const fillRef = useRef<HTMLDivElement>(null);
  const ballRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const doc = document.documentElement;
      const max = Math.max(1, doc.scrollHeight - window.innerHeight);
      const progress = Math.max(0, Math.min(1, window.scrollY / max));

      if (fillRef.current) {
        fillRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (ballRef.current) {
        if (prefersReduced) {
          ballRef.current.style.opacity = '0';
        } else {
          const trackW = Math.max(0, window.innerWidth - 18);
          const x = progress * trackW;
          const deg = progress * 720;
          ballRef.current.style.transform = `translate3d(${x.toFixed(1)}px, 0, 0) rotate(${deg.toFixed(1)}deg)`;
          ballRef.current.style.opacity = progress > 0.01 ? '1' : '0';
        }
      }
    };

    const onScroll = () => {
      if (rafId === null) rafId = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] md:h-[3px]"
      aria-hidden="true"
    >
      <div className="h-full w-full bg-slate-200/40">
        <div
          ref={fillRef}
          className="h-full w-full origin-left bg-gradient-to-r from-navy-900 via-cricket-orange to-amber-500 will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
      <div
        ref={ballRef}
        className="absolute -top-[4px] left-0 h-3 w-3 opacity-0 transition-opacity duration-200 will-change-transform md:-top-[5px] md:h-[14px] md:w-[14px] motion-reduce:hidden"
        style={{ transform: 'translate3d(0, 0, 0)' }}
      >
        <CricketBallIcon className="h-full w-full drop-shadow-sm" />
      </div>
    </div>
  );
}
