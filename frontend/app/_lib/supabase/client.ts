import { createBrowserClient } from "@supabase/ssr";
import { readSupabasePublicConfig } from "./config";

const { supabaseUrl, supabasePublicKey } = readSupabasePublicConfig();

export const supabaseBrowserClient = createBrowserClient(supabaseUrl, supabasePublicKey);
