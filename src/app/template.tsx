'use client';

import { useEffect, useState } from 'react';

export default function Template({ children }: { children: React.ReactNode }) {
  const [showWipe, setShowWipe] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    // Keep mobile route transitions lightweight (simple fade/slide via .animate-page-enter)
    if (prefersReduced || isMobile) return;

    setShowWipe(true);
    const timer = window.setTimeout(() => setShowWipe(false), 460);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {showWipe && (
        <div
          className="sj-bat-wipe pointer-events-none fixed inset-0 z-[60] hidden overflow-hidden md:block"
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
