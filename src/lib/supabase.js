
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabaseConfigured = Boolean(
  supabaseUrl && supabaseAnonKey
);

export const supabase = supabaseConfigured
  ? createClient()
  : null;

function createClient() {
  // Supabase client is loaded from the installed package.
  return new SupabaseClient(supabaseUrl, supabaseAnonKey);
}
