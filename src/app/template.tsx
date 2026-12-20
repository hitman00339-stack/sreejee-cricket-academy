'use client';

import { useEffect, useState } from 'react';

export default function Template({ children }: { children: React.ReactNode }) {
  const [showWipe, setShowWipe] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const isMobile = window.innerWidth < 768;
    setShowWipe(true);
    // Unmount fixed overlay completely after animation (260ms mobile / 420ms desktop)
    const timer = window.setTimeout(() => setShowWipe(false), isMobile ? 310 : 470);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showWipe && (
        <div
          className="sj-bat-wipe pointer-events-none fixed inset-0 z-[60] overflow-hidden opacity-85 md:opacity-100"
          aria-hidden="true"
        >
          <div className="sj-bat-wipe-panel sj-bat-wipe-navy absolute -inset-x-[20%] inset-y-0" />
          <div className="sj-bat-wipe-panel sj-bat-wipe-orange absolute -inset-x-[20%] inset-y-0" />
        </div>
      )}
      <div className="animate-page-enter">{children}</div>
    </>
  );
}
