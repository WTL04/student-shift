export function readSupabasePublicConfig() {
  const supabasePublicID = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_ID;
  const supabasePublicKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLIC_KEY;
  if (!supabasePublicID || !supabasePublicKey) {
    throw new Error("Missing NEXT_PUBLIC_SUPABASE_PUBLIC_ID / NEXT_PUBLIC_SUPABASE_PUBLIC_KEY");
  }
  return {
    supabaseUrl: `https://${supabasePublicID}.supabase.co`,
    supabasePublicKey,
  };
}
