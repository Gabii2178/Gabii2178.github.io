import { createClient } from "@supabase/supabase-js";

// Public publishable key by design (Row Level Security protects the data:
// public can read portfolio content; only the signed-in owner can write).
// Env vars override these defaults when set (e.g. in GitHub Actions).
const url =
  process.env.NEXT_PUBLIC_SUPABASE_URL ||
  "https://ernsjzrqtatfpjkfemls.supabase.co";
const anonKey =
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
  "sb_publishable_gjMYJR1uN2zK4PrM0QOzpA_-zYV0uDh";

export const supabase = createClient(url, anonKey);
