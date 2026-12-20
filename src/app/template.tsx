'use client';

import { useEffect, useState } from 'react';

export default function Template({ children }: { children: React.ReactNode }) {
  const [showWipe, setShowWipe] = useState(true);

  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      setShowWipe(false);
      return;
    }
    const timer = window.setTimeout(() => setShowWipe(false), 480);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Fast (~420ms) diagonal cricket-bat-swing transition wipe — unmounts completely when done */}
      {showWipe && (
        <div
          className="sj-bat-wipe pointer-events-none fixed inset-0 z-[60] overflow-hidden"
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
