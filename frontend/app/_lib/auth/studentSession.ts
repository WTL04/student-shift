import { redirect } from "next/navigation";
import { createSupabaseServerClient } from "../supabase/server";

export async function requireStudentSession() {
  const supabaseServerClient = await createSupabaseServerClient();
  const { data } = await supabaseServerClient.auth.getUser();
  if (!data.user) redirect("/login");

  const userMetadata = data.user.user_metadata ?? {};
  if (userMetadata.role === "parent") redirect("/parent");
  if (userMetadata.role !== "student") {
    redirect(
      "/login?auth_error=" +
        encodeURIComponent("Choose whether you are signing in as a student or a parent."),
    );
  }

  return { supabaseServerClient, user: data.user, userMetadata };
}
