import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error(
    "Missing Supabase environment variables. Create a .env.local file with:\n" +
    "NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co\n" +
    "NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key\n\n" +
    "Get these from your Supabase project: Settings > API"
  );
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
  },
});
