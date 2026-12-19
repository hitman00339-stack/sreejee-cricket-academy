'use client';

/**
 * Big-firm zero-shift skeleton library (Swiggy / Blinkit / Apple style).
 * Every placeholder matches the exact aspect ratio & rhythm of its live route.
 */
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`skeleton ${className}`} aria-hidden="true" />;
}

function PageHeaderSkeleton() {
  return (
    <div className="bg-navy-900 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Skeleton className="h-6 w-28 rounded-full bg-white/15" />
        <Skeleton className="mt-4 h-9 w-3/4 max-w-md rounded-xl bg-white/15" />
        <Skeleton className="mt-3 h-4 w-full max-w-lg rounded-lg bg-white/10" />
      </div>
    </div>
  );
}

export function HomeSkeleton() {
  return (
    <div className="bg-surface-canvas pb-16" role="status" aria-label="Loading home page • लोड हो रहा है">
      {/* Hero */}
      <div className="bg-navy-950 px-4 pb-24 pt-16 sm:px-6 sm:pt-24">
        <div className="mx-auto max-w-7xl space-y-5">
          <Skeleton className="h-7 w-64 rounded-full bg-white/15" />
          <Skeleton className="h-12 w-4/5 max-w-xl rounded-2xl bg-white/15" />
          <Skeleton className="h-5 w-full max-w-lg rounded-lg bg-white/10" />
          <div className="flex flex-wrap gap-3 pt-2">
            <Skeleton className="h-12 w-44 rounded-2xl bg-white/20" />
            <Skeleton className="h-12 w-40 rounded-2xl bg-white/15" />
          </div>
        </div>
      </div>

      {/* Stats row */}
      <div className="mx-auto -mt-12 max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-3 rounded-3xl border border-slate-200/80 bg-white p-4 shadow-card lg:grid-cols-4 lg:p-6">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="space-y-2 rounded-2xl bg-slate-50 px-4 py-4">
              <Skeleton className="mx-auto h-7 w-16 rounded-lg" />
              <Skeleton className="mx-auto h-3 w-24 rounded-md" />
            </div>
          ))}
        </div>
      </div>

      {/* Section + 3 cards */}
      <div className="mx-auto max-w-7xl px-4 pt-16 sm:px-6">
        <Skeleton className="mx-auto h-6 w-36 rounded-full" />
        <Skeleton className="mx-auto mt-3 h-8 w-72 rounded-xl" />
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="card-surface space-y-3 p-6">
              <Skeleton className="h-12 w-12 rounded-2xl" />
              <Skeleton className="h-5 w-3/4 rounded-lg" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-4 w-5/6 rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CardListSkeleton({ count = 3 }: { count?: number }) {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading cards • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        <div className="grid gap-6 md:grid-cols-3">
          {Array.from({ length: count }).map((_, i) => (
            <div key={i} className="card-surface overflow-hidden">
              <Skeleton className="aspect-[16/10] w-full rounded-none" />
              <div className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-2">
                  <Skeleton className="h-5 w-24 rounded-full" />
                  <Skeleton className="h-3.5 w-16 rounded-md" />
                </div>
                <Skeleton className="h-5 w-11/12 rounded-lg" />
                <Skeleton className="h-4 w-4/5 rounded-md" />
                <Skeleton className="h-4 w-2/3 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProgramsSkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading programs • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        <div>
          <Skeleton className="h-7 w-56 rounded-xl" />
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            {[0, 1, 2].map((i) => (
              <div key={i} className="card-surface space-y-3 p-6">
                <Skeleton className="h-5 w-24 rounded-full" />
                <Skeleton className="h-6 w-3/4 rounded-lg" />
                <Skeleton className="h-4 w-2/3 rounded-md" />
                <Skeleton className="h-4 w-1/2 rounded-md" />
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card-surface space-y-3 p-6">
              <Skeleton className="h-4 w-20 rounded-md" />
              <Skeleton className="h-6 w-3/4 rounded-lg" />
              <Skeleton className="h-9 w-28 rounded-xl" />
              <Skeleton className="h-4 w-full rounded-md" />
              <Skeleton className="h-10 w-full rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function HostelSkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading hostel • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-7xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-2">
          <Skeleton className="aspect-[16/10] w-full rounded-3xl" />
          <div className="card-surface space-y-4 p-7">
            <Skeleton className="h-7 w-56 rounded-xl" />
            {[0, 1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-4 w-full rounded-md" />
            ))}
          </div>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="card-surface space-y-2 p-5">
              <Skeleton className="h-3.5 w-24 rounded-md" />
              <Skeleton className="h-5 w-3/4 rounded-lg" />
              <Skeleton className="h-3.5 w-full rounded-md" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function GallerySkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading gallery • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
        {/* Filter chips */}
        <div className="flex gap-2 overflow-hidden">
          {['w-16', 'w-24', 'w-20', 'w-20', 'w-24'].map((wClass, i) => (
            <Skeleton key={i} className={`h-10 shrink-0 rounded-full ${wClass}`} />
          ))}
        </div>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="card-surface overflow-hidden">
              <Skeleton className="aspect-[4/3] w-full rounded-none" />
              <div className="p-4">
                <Skeleton className="h-4 w-3/4 rounded-md" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdmissionSkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading admission form • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-3xl px-4 pt-8 sm:px-6">
        <div className="mb-7 grid grid-cols-4 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <Skeleton className="h-9 w-9 rounded-full" />
              <Skeleton className="h-3 w-16 rounded-md" />
            </div>
          ))}
        </div>
        <div className="card-surface space-y-5 p-6 sm:p-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="space-y-2">
              <Skeleton className="h-3.5 w-32 rounded-md" />
              <Skeleton className="h-12 w-full rounded-2xl" />
            </div>
          ))}
          <div className="flex justify-end pt-4">
            <Skeleton className="h-12 w-36 rounded-2xl" />
          </div>
        </div>
      </div>
    </div>
  );
}

export function TrialSkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading trial form • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto max-w-2xl px-4 pt-8 sm:px-6">
        <div className="card-surface space-y-4 p-6 sm:p-8">
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-12 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-12 w-full rounded-2xl" />
          <div className="grid gap-4 sm:grid-cols-2">
            <Skeleton className="h-12 w-full rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl" />
          </div>
          <Skeleton className="h-12 w-full rounded-2xl" />
        </div>
      </div>
    </div>
  );
}

export function ParentSkeleton() {
  return (
    <div className="bg-surface-canvas pb-20" role="status" aria-label="Loading parent portal • लोड हो रहा है">
      <PageHeaderSkeleton />
      <div className="mx-auto grid max-w-5xl gap-8 px-4 pt-10 md:grid-cols-12 sm:px-6">
        <div className="card-surface space-y-4 p-6 md:col-span-6 sm:p-8">
          <Skeleton className="h-12 w-12 rounded-2xl" />
          <Skeleton className="h-6 w-2/3 rounded-lg" />
          <Skeleton className="h-12 w-full rounded-2xl" />
          <Skeleton className="h-12 w-full rounded-2xl" />
        </div>
        <div className="card-surface space-y-3 p-6 md:col-span-6 sm:p-8">
          <Skeleton className="h-5 w-1/2 rounded-lg" />
          {[0, 1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-4 w-full rounded-md" />
          ))}
        </div>
      </div>
    </div>
  );
}

export function AdminDashboardSkeleton() {
  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6 lg:p-8" role="status" aria-label="Loading admin dashboard">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-2">
          <Skeleton className="h-8 w-52 rounded-xl" />
          <Skeleton className="h-4 w-72 rounded-md" />
        </div>
        <div className="flex gap-2">
          <Skeleton className="h-11 w-36 rounded-2xl" />
          <Skeleton className="h-11 w-28 rounded-2xl" />
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className="card-surface space-y-3 p-5">
            <Skeleton className="h-3.5 w-24 rounded-md" />
            <Skeleton className="h-9 w-16 rounded-xl" />
          </div>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2">
        {[0, 1].map((col) => (
          <div key={col} className="card-surface space-y-3 p-6">
            <Skeleton className="h-5 w-40 rounded-lg" />
            {[0, 1, 2, 3].map((row) => (
              <Skeleton key={row} className="h-14 w-full rounded-2xl" />
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export function AdminListSkeleton({ rows = 5, embedded = false }: { rows?: number; embedded?: boolean }) {
  return (
    <div
      className={embedded ? 'space-y-4' : 'mx-auto max-w-6xl space-y-5 p-4 sm:p-6 lg:p-8'}
      role="status"
      aria-label="Loading records"
    >
      {!embedded && (
        <>
          <div className="space-y-2">
            <Skeleton className="h-8 w-60 rounded-xl" />
            <Skeleton className="h-4 w-80 max-w-full rounded-md" />
          </div>
          <div className="card-surface flex flex-col gap-3 p-4 sm:flex-row">
            <Skeleton className="h-12 flex-1 rounded-2xl" />
            <Skeleton className="h-12 w-full rounded-2xl sm:w-40" />
            <Skeleton className="h-12 w-full rounded-2xl sm:w-36" />
          </div>
        </>
      )}
      <div className="space-y-3">
        {Array.from({ length: rows }).map((_, i) => (
          <div key={i} className="card-surface flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2 sm:w-2/3">
              <div className="flex items-center gap-2">
                <Skeleton className="h-5 w-40 rounded-lg" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <Skeleton className="h-3.5 w-full max-w-md rounded-md" />
            </div>
            <div className="flex gap-2">
              <Skeleton className="h-10 w-20 rounded-xl" />
              <Skeleton className="h-10 w-24 rounded-xl" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
