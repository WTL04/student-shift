import { redirect } from "next/navigation";
import { getServerAuthState } from "./serverAuth";

export async function requireStudentSession() {
  const { supabaseServerClient, user, userMetadata } = await getServerAuthState();
  if (!user) redirect("/login");

  if (userMetadata.role === "parent") redirect("/parent");
  if (userMetadata.role !== "student") {
    redirect(
      "/login?auth_error=" +
        encodeURIComponent("Choose whether you are signing in as a student or a parent."),
    );
  }

  return { supabaseServerClient, user, userMetadata };
}
