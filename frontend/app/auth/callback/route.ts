import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/app/_lib/supabase/server";

export async function GET(request: Request) {
  const requestUrl = new URL(request.url);
  const verificationCode = requestUrl.searchParams.get("code");
  if (verificationCode) {
    const supabaseServerClient = await createSupabaseServerClient();
    const { error } = await supabaseServerClient.auth.exchangeCodeForSession(verificationCode);
    if (!error) {
      return NextResponse.redirect(new URL("/", requestUrl.origin));
    }
  }
  return NextResponse.redirect(new URL("/login", requestUrl.origin));
}
