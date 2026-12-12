import { createBrowserClient } from "@supabase/ssr";

const supabasePublicID = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_ID;
const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_KEY;
const supabaseProjectUrl = `https://${supabasePublicID}.supabase.co`;

if (!supabasePublicID || !supabasePublicKey) {
  throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLIC_ID / NEXT_PUBLIC_SUPABASE_PUBLIC_KEY");
}

export const supabaseBrowserClient = createBrowserClient(supabaseProjectUrl, supabasePublicKey);
