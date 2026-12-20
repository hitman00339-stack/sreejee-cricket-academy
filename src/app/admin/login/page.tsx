'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { AlertTriangle, ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import { createClient, isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminLoginPage() {
  const router = useRouter();
  const configured = isSupabaseConfigured();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const supabase = createClient();
    if (!supabase) {
      setError('Supabase environment variables are not configured yet.');
      return;
    }

    setLoading(true);
    try {
      const { error: signInErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });
      if (signInErr) {
        setError(signInErr.message || 'Invalid email or password.');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('Could not connect to authentication service.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-4 py-12 pitch-pattern">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-bold text-slate-300 hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Public Website
        </Link>

        <div className="rounded-3xl border border-white/10 bg-white p-7 shadow-2xl sm:p-9">
          <div className="flex items-center gap-3">
            <img
              src="/images/sjca-logo.svg"
              alt="Sree Jee Cricket Academy Logo"
              width={48}
              height={48}
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div>
              <h1 className="text-xl font-extrabold text-navy-900">Coach Admin Login</h1>
              <p className="text-xs font-medium text-slate-500">Sree Jee Cricket Academy</p>
            </div>
          </div>

          {!configured && (
            <div className="mt-5 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-xs leading-relaxed text-amber-900">
              <div className="flex items-center gap-1.5 font-extrabold">
                <AlertTriangle className="h-4 w-4 shrink-0" />
                Supabase Setup Pending
              </div>
              <p className="mt-1.5">
                Create a separate Supabase project for Sree Jee, run{' '}
                <code className="rounded bg-amber-100 px-1 py-0.5 font-mono">
                  supabase/migrations/001_sreejee_schema.sql
                </code>
                , add your keys to <code className="font-mono">.env.local</code>, and insert Coach Raj Yadav into{' '}
                <code className="font-mono">public.admin_users</code>.
              </p>
              <Link
                href="/admin"
                className="mt-3 inline-flex font-extrabold text-navy-900 underline"
              >
                Preview Admin Dashboard Layout →
              </Link>
            </div>
          )}

          {error && (
            <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-bold text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="mt-6 space-y-4">
            <div>
              <label htmlFor="admin_email" className="field-label">
                Admin Email
              </label>
              <input
                id="admin_email"
                type="email"
                required
                autoComplete="email"
                className="field-input"
                placeholder="coach@sreejeecricket.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div>
              <label htmlFor="admin_password" className="field-label">
                Password
              </label>
              <input
                id="admin_password"
                type="password"
                required
                autoComplete="current-password"
                className="field-input"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <button type="submit" disabled={loading || !configured} className="btn-primary w-full">
              <Lock className="h-4 w-4" />
              {loading ? 'Signing in...' : 'Sign In to Admin Panel'}
            </button>
          </form>

          <div className="mt-6 flex items-center gap-2 rounded-xl bg-slate-50 px-3.5 py-2.5 text-[11px] text-slate-600">
            <ShieldCheck className="h-4 w-4 shrink-0 text-cricket-green" />
            Uses isolated <code className="font-mono">sjca-auth</code> session cookie with RBAC check against{' '}
            <code className="font-mono">admin_users</code>.
          </div>
        </div>
      </div>
    </div>
  );
}
