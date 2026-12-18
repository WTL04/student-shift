import type { User } from "@supabase/supabase-js";
import { cache } from "react";
import { createSupabaseServerClient } from "../supabase/server";

export type SupabaseServerClient = Awaited<
  ReturnType<typeof createSupabaseServerClient>
>;

export interface ServerAuthState {
  supabaseServerClient: SupabaseServerClient;
  user: User | null;
  userMetadata: Record<string, unknown>;
}

/**
 * Memoized per server request so the header and route guards share one
 * Supabase auth check instead of repeating it in the same render.
 */
export const getServerAuthState = cache(async (): Promise<ServerAuthState> => {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  const user = data.user;
  const userMetadata: Record<string, unknown> = user?.user_metadata ?? {};

  return { supabaseServerClient, user, userMetadata };
});
