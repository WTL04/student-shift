import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";
import { io } from "next/cache";

export async function createSupabaseServerClient() {
  await io();
  const supabasePublicID = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_ID;
  const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_KEY;
  if (!supabasePublicID || !supabasePublicKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLIC_ID / NEXT_PUBLIC_SUPABASE_PUBLIC_KEY");
  }
  const cookieStore = await cookies();
  return createServerClient(
    `https://${supabasePublicID}.supabase.co`,
    supabasePublicKey,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options: CookieOptions }[]) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        },
      },
    },
  );
}
