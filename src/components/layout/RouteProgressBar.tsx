'use client';

import { useEffect, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

/**
 * Lightweight GPU-composited top progress bar (scaleX only) triggered on internal link clicks
 * and dismissed cleanly when the new route commits.
 */
export default function RouteProgressBar() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);

  // Dismiss progress bar when navigation commits
  useEffect(() => {
    setNavigating(false);
  }, [pathname, searchParams]);

  // Listen for same-origin anchor clicks
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const anchor = (e.target as HTMLElement | null)?.closest('a');
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:')) return;
      if (anchor.target && anchor.target !== '_self') return;

      try {
        const dest = new URL(anchor.href, window.location.href);
        if (dest.origin !== window.location.origin) return;
        if (dest.pathname === window.location.pathname && dest.search === window.location.search) return;
        setNavigating(true);
      } catch {
        // ignore invalid hrefs
      }
    };

    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, []);

  // Safety auto-hide so the bar can never stick on cancelled navigations
  useEffect(() => {
    if (!navigating) return;
    const timer = window.setTimeout(() => setNavigating(false), 6000);
    return () => window.clearTimeout(timer);
  }, [navigating]);

  if (!navigating) return null;

  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[3px] overflow-hidden bg-transparent"
      aria-hidden="true"
    >
      <div className="animate-route-bar h-full w-full bg-gradient-to-r from-cricket-orange via-amber-400 to-cricket-green shadow-[0_0_8px_rgba(249,115,22,0.65)]" />
    </div>
  );
}
