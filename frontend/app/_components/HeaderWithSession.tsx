import { getServerAuthState } from "../_lib/auth/serverAuth";
import type { Role } from "../_lib/auth/types";
import SiteHeader from "./SiteHeader";

export default async function HeaderWithSession() {
  const { userMetadata } = await getServerAuthState();
  const rawRole = userMetadata.role;
  const signedInRole: Role | null =
    rawRole === "student" || rawRole === "parent" ? rawRole : null;

  return <SiteHeader signedInRole={signedInRole} sessionLoaded />;
}
