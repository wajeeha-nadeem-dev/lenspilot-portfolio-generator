import { supabase } from './supabase';

export async function savePortfolio({ userId, data, theme, portfolioId }) {
  if (!supabase) return { data: null, error: null };

  const payload = {
    user_id: userId,
    title: data.title || data.name || 'Untitled portfolio',
    theme,
    content: { ...data, theme },
    is_public: false,
    updated_at: new Date().toISOString(),
  };

  const query = portfolioId
    ? supabase.from('portfolios').update(payload).eq('id', portfolioId).eq('user_id', userId).select().single()
    : supabase.from('portfolios').insert(payload).select().single();

  return query;
}
