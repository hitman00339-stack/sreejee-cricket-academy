'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Native-scroll controller:
 * - Zero wheel/touch/keyboard hijacking — relies 100% on native browser scrolling
 *   for bulletproof mouse wheel, trackpad inertia, touch drag, scrollbar, and keyboard navigation.
 * - Clears any stale `data-sheet-open` body lock attribute on mount, route change, and unmount.
 * - Resets scroll position cleanly to the top on route navigation (preserving hash anchors).
 */
export default function SmoothScrollProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    // Always clear any lingering mobile sheet/lightbox flag on route change
    if (document.body.dataset.sheetOpen) {
      delete document.body.dataset.sheetOpen;
    }

    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }

    // Also notify scroll-linked indicators (progress bar, hero parallax, pinned rail)
    window.dispatchEvent(new Event('scroll'));
  }, [pathname]);

  useEffect(() => {
    return () => {
      if (document.body.dataset.sheetOpen) {
        delete document.body.dataset.sheetOpen;
      }
    };
  }, []);

  return <>{children}</>;
}
