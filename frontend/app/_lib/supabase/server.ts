import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { io } from "next/cache";
import { cookies } from "next/headers";
import { readSupabasePublicConfig } from "./config";

export async function createSupabaseServerClient() {
  await io();
  const { supabaseUrl, supabasePublicKey } = readSupabasePublicConfig();
  const cookieStore = await cookies();
  return createServerClient(supabaseUrl, supabasePublicKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Server Components cannot write cookies. Proxy refreshes the session first.
        }
      },
    },
  });
}
