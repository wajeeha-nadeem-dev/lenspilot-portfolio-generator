import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

function AdminPanel() {
  const { user, role, signOut } = useAuth();
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    async function loadStats() {
      if (!supabase || role !== 'admin') {
        setIsLoading(false);
        return;
      }

      const [users, portfolios, published, events] = await Promise.all([
        supabase.from('profiles').select('id', { count: 'exact', head: true }),
        supabase.from('portfolios').select('id', { count: 'exact', head: true }),
        supabase.from('portfolios').select('id', { count: 'exact', head: true }).eq('is_public', true),
        supabase.from('analytics_events').select('id', { count: 'exact', head: true }),
      ]);

      if (!isMounted) return;
      const failed = [users, portfolios, published, events].find((result) => result.error);
      if (failed) setError(failed.error.message);
      setStats({ users: users.count || 0, portfolios: portfolios.count || 0, published: published.count || 0, events: events.count || 0 });
      setIsLoading(false);
    }

    loadStats();
    return () => { isMounted = false; };
  }, [role]);

  if (role !== 'admin') {
    return (
      <main className="min-h-screen bg-[#f5efe8] px-4 py-10 text-[#221d1a]">
        <div className="mx-auto max-w-lg rounded-[28px] border border-[#dfd0c1] bg-white/75 p-8 text-center shadow-[0_20px_50px_rgba(72,62,53,0.08)]">
          <p className="text-[10px] uppercase tracking-[0.28em] text-[#8b6853]">Restricted area</p>
          <h1 className="mt-3 text-3xl font-semibold">Admin access required</h1>
          <p className="mt-3 text-sm text-[#6a625b]">This account does not have administrator permissions.</p>
          <button onClick={signOut} className="mt-6 rounded-full bg-[#2b2a28] px-6 py-3 text-sm font-medium text-[#f8f3ee]">Sign out</button>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#f5efe8] px-4 py-6 text-[#221d1a] md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dfd0c1] pb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#7c6457]">LensPilot operations</p>
            <h1 className="mt-2 text-3xl font-semibold">Admin overview</h1>
            <p className="mt-1 text-sm text-[#6a625b]">Signed in as {user?.email}</p>
          </div>
          <button onClick={signOut} className="rounded-full border border-[#cdbbaa] px-4 py-3 text-sm font-medium text-[#4f4741]">Sign out</button>
        </header>

        {error && <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{error}</p>}
        {isLoading ? <p className="py-20 text-center text-sm text-[#6a625b]">Loading analytics...</p> : (
          <section className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ['Registered users', stats.users],
              ['Portfolios', stats.portfolios],
              ['Published', stats.published],
              ['Tracked events', stats.events],
            ].map(([label, value]) => (
              <article key={label} className="rounded-[24px] border border-[#dfd0c1] bg-white/75 p-5 shadow-[0_16px_40px_rgba(72,62,53,0.06)]">
                <p className="text-[10px] uppercase tracking-[0.18em] text-[#8b6853]">{label}</p>
                <p className="mt-4 text-4xl font-semibold">{value}</p>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default AdminPanel;
