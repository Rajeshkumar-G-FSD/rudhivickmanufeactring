import { createClient } from "@supabase/supabase-js";

let supabase;
export function getSupabase() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !anonKey) throw new Error("Supabase is not configured. Add the values from .env.local.");
  if (!supabase) supabase = createClient(url, anonKey);
  return supabase;
}
