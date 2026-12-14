'use client';

import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Lang } from './types';

export const MAX_APPROVED_TIPS_PER_PORT = 3;

export interface CustomerTip {
  id: string;
  port_slug: string;
  author_name: string;
  tip_text: string;
  lang: Lang;
  status: 'pending' | 'approved';
  created_at: string;
  approved_at: string | null;
}

let browserClient: SupabaseClient | null | undefined;

/**
 * Liefert den öffentlichen Browser-Client für Supabase (Anon-Key + Row Level Security).
 * Gibt `null` zurück, wenn NEXT_PUBLIC_SUPABASE_URL oder NEXT_PUBLIC_SUPABASE_ANON_KEY
 * beim Build nicht gesetzt waren – die statische Seite bleibt dann voll funktionsfähig.
 */
export function getTipsSupabaseClient(): SupabaseClient | null {
  if (browserClient !== undefined) return browserClient;
  const url = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? '').trim();
  const anonKey = (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ?? '').trim();
  if (!url || !anonKey) {
    browserClient = null;
    return null;
  }
  browserClient = createClient(url, anonKey, {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true,
    },
  });
  return browserClient;
}
