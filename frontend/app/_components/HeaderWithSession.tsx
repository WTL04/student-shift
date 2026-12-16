import type { Role } from "../_lib/auth/types";
import { createSupabaseServerClient } from "../_lib/supabase/server";
import SiteHeader from "./SiteHeader";

export default async function HeaderWithSession() {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  const rawRole = data.user?.user_metadata?.role;
  const signedInRole: Role | null =
    rawRole === "student" || rawRole === "parent" ? rawRole : null;

  return <SiteHeader signedInRole={signedInRole} sessionLoaded />;
}
