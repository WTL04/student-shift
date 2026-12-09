// app/_lib/supabase/client.ts
import { createBrowserClient } from "@supabase/ssr";

const supabaseProjectID = process.env.NEXT_SUPABASE_PUBLIC_ID;
const supabasePublicKey = process.env.NEXT_SUPABASE_PUBLIC_KEY ;

if (!supabaseProjectID || !supabasePublicKey) {
  throw new Error("Missing NEXT_SUPABASE_PUBLIC_ID / NEXT_SUPABASE_PUBLIC_KEY");
}

export const supabase = createBrowserClient(supabaseProjectID, supabasePublicKey);
