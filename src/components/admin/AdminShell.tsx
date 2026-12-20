'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import {
  BedDouble,
  CalendarCheck,
  CreditCard,
  ExternalLink,
  Image,
  LayoutDashboard,
  LogOut,
  Menu,
  Megaphone,
  PhoneCall,
  Settings,
  Shield,
  Users,
  UserPlus,
  X,
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';
import type { AdminUser } from '@/lib/types';

const ACTIVE_NAV = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/enquiries', label: 'Enquiries & Admissions', icon: UserPlus },
  { href: '/admin/trials', label: 'Free Trials', icon: CalendarCheck },
];

const ROADMAP_NAV = [
  { label: 'Students & Batches', phase: 'P2', icon: Users },
  { label: 'Fees & Receipts', phase: 'P2', icon: CreditCard },
  { label: 'Hostel Rooms (25 beds)', phase: 'P2', icon: BedDouble },
  { label: 'Announcements & Logs', phase: 'P3', icon: Megaphone },
  { label: 'AI Voice Calls', phase: 'P4', icon: PhoneCall },
  { label: 'Gallery & CMS', phase: 'P2', icon: Image },
  { label: 'Settings & Rules', phase: 'P2', icon: Settings },
];

export default function AdminShell({
  admin,
  isLiveDb,
  children,
}: {
  admin: AdminUser | null;
  isLiveDb: boolean;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const handleSignOut = async () => {
    const supabase = createClient();
    if (supabase) await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  const navContent = (
    <div className="flex h-full flex-col bg-navy-950 text-white">
      <div className="flex items-center justify-between border-b border-white/10 px-5 py-5">
        <Link href="/admin" className="flex items-center gap-3">
          <img
            src="/images/sjca-logo.svg"
            alt="Sree Jee Cricket Academy Logo"
            width={40}
            height={40}
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div>
            <div className="font-heading text-sm font-extrabold leading-tight">Sree Jee Admin</div>
            <div className="text-[11px] font-semibold text-slate-400">Coach Raj Yadav (Sherra)</div>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 lg:hidden"
          aria-label="Close sidebar"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-6 overflow-y-auto px-3 py-5">
        <div>
          <div className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
            Phase 1 Live
          </div>
          <ul className="mt-2 space-y-1">
            {ACTIVE_NAV.map((item) => {
              const Icon = item.icon;
              const active =
                item.href === '/admin' ? pathname === '/admin' : pathname.startsWith(item.href);
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-bold transition ${
                      active
                        ? 'bg-cricket-orange text-white shadow-sm'
                        : 'text-slate-300 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <div className="px-3 text-[10px] font-extrabold uppercase tracking-widest text-slate-500">
            Upcoming Modules
          </div>
          <ul className="mt-2 space-y-1">
            {ROADMAP_NAV.map((item) => {
              const Icon = item.icon;
              return (
                <li
                  key={item.label}
                  className="flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-slate-500"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 shrink-0" />
                    {item.label}
                  </span>
                  <span className="rounded bg-white/10 px-1.5 py-0.5 text-[10px] font-bold text-slate-400">
                    {item.phase}
                  </span>
                </li>
              );
            })}
          </ul>
        </div>
      </nav>

      <div className="space-y-2 border-t border-white/10 p-4">
        <div className="rounded-xl bg-white/5 px-3 py-2.5">
          <div className="flex items-center gap-2 text-xs font-bold text-white">
            <Shield className="h-3.5 w-3.5 text-cricket-green" />
            {admin ? admin.full_name : 'Setup Mode'}
          </div>
          <div className="mt-0.5 truncate text-[11px] text-slate-400">
            {admin ? `${admin.role.toUpperCase()} • ${admin.email}` : 'Connect Supabase keys'}
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center justify-center gap-2 rounded-xl border border-white/15 px-3 py-2 text-xs font-bold text-slate-200 hover:bg-white/10"
        >
          <ExternalLink className="h-3.5 w-3.5" />
          Public Website
        </Link>
        {admin && (
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-red-500/15 px-3 py-2 text-xs font-bold text-red-300 hover:bg-red-500/25"
          >
            <LogOut className="h-3.5 w-3.5" />
            Sign Out
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-surface-canvas">
      {/* Desktop sidebar */}
      <aside className="hidden w-64 shrink-0 lg:block">{navContent}</aside>

      {/* Mobile drawer */}
      {open && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-navy-950/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="relative z-10 h-full w-72 max-w-[85vw]">{navContent}</aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex items-center justify-between gap-3 border-b border-surface-border bg-white/95 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setOpen(true)}
              className="rounded-xl border border-slate-200 p-2 text-navy-900 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="text-sm font-extrabold text-navy-900">Academy Command Console</div>
          </div>

          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider ${
              isLiveDb ? 'bg-green-100 text-cricket-green-dark' : 'bg-amber-100 text-amber-800'
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${isLiveDb ? 'bg-cricket-green' : 'bg-amber-500'}`}
            />
            {isLiveDb ? 'Supabase Live' : 'Setup Pending'}
          </span>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
