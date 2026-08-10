import { cache } from "react";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";

// Used from Server Components, Server Actions, and Route Handlers.
// `cookies()` is async in this Next.js version, so this factory is too.
export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Writing cookies from a Server Component render throws —
            // safe to ignore here because proxy.ts refreshes the
            // session cookie on every request instead.
          }
        },
      },
    }
  );
}

// Wrapped in React's cache() so that within a single request, every
// place that calls getCurrentUser() (the root layout for the nav bar,
// a page that needs to know who's logged in, etc.) shares one actual
// Supabase auth check instead of doing it once per call site.
export const getCurrentUser = cache(async () => {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  return user;
});
