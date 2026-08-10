import { createBrowserClient } from "@supabase/ssr";

// Used from Client Components. Safe to call anywhere on the client —
// it just reads the public URL/key (not secret) and talks to Supabase
// directly from the browser, relying on Row Level Security to keep
// each user's data private.
export function createClient() {
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
