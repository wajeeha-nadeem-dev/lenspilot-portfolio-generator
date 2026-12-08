import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { supabase } from '../lib/supabase';

function Dashboard({ onCreatePortfolio }) {
  const { user, signOut } = useAuth();
  const [portfolios, setPortfolios] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadPortfolios() {
      if (!supabase || !user) {
        setIsLoading(false);
        return;
      }

      const { data, error } = await supabase
        .from('portfolios')
        .select('id, title, theme, is_public, updated_at, created_at')
        .eq('user_id', user.id)
        .order('updated_at', { ascending: false });

      if (!isMounted) return;
      if (error) setLoadError(error.message);
      setPortfolios(data || []);
      setIsLoading(false);
    }

    loadPortfolios();
    return () => { isMounted = false; };
  }, [user]);

  return (
    <main className="min-h-screen bg-[#f5efe8] px-4 py-6 text-[#221d1a] md:px-8">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[#dfd0c1] pb-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#7c6457]">LensPilot workspace</p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">Your portfolios</h1>
            <p className="mt-1 text-sm text-[#6a625b]">{user?.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <button onClick={onCreatePortfolio} className="rounded-full bg-[#2b2a28] px-5 py-3 text-sm font-medium text-[#f8f3ee] transition hover:-translate-y-0.5">
              New portfolio
            </button>
            <button onClick={signOut} className="rounded-full border border-[#cdbbaa] px-4 py-3 text-sm font-medium text-[#4f4741] transition hover:bg-white/60">
              Sign out
            </button>
          </div>
        </header>

        {loadError && <p className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">{loadError}</p>}

        {isLoading ? (
          <div className="py-20 text-center text-sm text-[#6a625b]">Loading your workspace...</div>
        ) : portfolios.length === 0 ? (
          <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="mt-10 rounded-[28px] border border-[#dfd0c1] bg-white/70 p-10 text-center shadow-[0_20px_50px_rgba(72,62,53,0.08)]">
            <p className="text-5xl">✦</p>
            <h2 className="mt-5 text-2xl font-semibold">Start your first portfolio</h2>
            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6a625b]">Your saved work will live here, ready to edit and publish whenever you are.</p>
            <button onClick={onCreatePortfolio} className="mt-6 rounded-full bg-[#2b2a28] px-6 py-3 text-sm font-medium text-[#f8f3ee]">Create portfolio</button>
          </motion.section>
        ) : (
          <section className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {portfolios.map((portfolio) => (
              <article key={portfolio.id} className="rounded-[24px] border border-[#dfd0c1] bg-white/75 p-5 shadow-[0_16px_40px_rgba(72,62,53,0.06)]">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#8b6853]">{portfolio.theme || 'sandstone'}</p>
                    <h2 className="mt-2 text-xl font-semibold">{portfolio.title || 'Untitled portfolio'}</h2>
                  </div>
                  <span className={`rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] ${portfolio.is_public ? 'bg-[#e1eee5] text-[#3e6a4c]' : 'bg-[#eee7df] text-[#76675b]'}`}>
                    {portfolio.is_public ? 'Published' : 'Draft'}
                  </span>
                </div>
                <p className="mt-8 text-xs text-[#80766e]">Updated {new Date(portfolio.updated_at || portfolio.created_at).toLocaleDateString()}</p>
              </article>
            ))}
          </section>
        )}
      </div>
    </main>
  );
}

export default Dashboard;
