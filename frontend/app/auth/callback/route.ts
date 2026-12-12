import { NextResponse } from "next/server";
import { createSupabaseServerClient } from "@/app/_lib/supabase/server";

const studentDashboardPath = "/student";
const parentDashboardPath = "/parent";

type SupabaseServerClient = Awaited<ReturnType<typeof createSupabaseServerClient>>;

function isDashboardPath(value: string | null): value is "/student" | "/parent" {
  return value === studentDashboardPath || value === parentDashboardPath;
}

function withoutTrailingSlash(value: string): string {
  return value.length > 1 ? value.replace(/\/+$/, "") : value;
}

function loginRedirect(requestUrl: URL, authError?: string) {
  const loginUrl = new URL("/login", requestUrl.origin);
  if (authError) loginUrl.searchParams.set("auth_error", authError);
  return NextResponse.redirect(loginUrl);
}

function humanizeProviderDenial(requestUrl: URL): string | undefined {
  const code = requestUrl.searchParams.get("error");
  const description = requestUrl.searchParams.get("error_description");
  if (!code && !description) return undefined;
  if (code === "access_denied") return "Sign-in was cancelled before completing. Try again.";
  return "School sign-in could not be completed. Try again.";
}

function dashboardRedirectForRole(requestUrl: URL, role: unknown) {
  if (role === "student") {
    return NextResponse.redirect(new URL(studentDashboardPath, requestUrl.origin));
  }
  if (role === "parent") {
    return NextResponse.redirect(new URL(parentDashboardPath, requestUrl.origin));
  }
  return null;
}

async function dashboardRedirectForSession(
  requestUrl: URL,
  supabaseServerClient: SupabaseServerClient,
) {
  try {
    const { data } = await supabaseServerClient.auth.getUser();
    if (!data.user) return null;
    return dashboardRedirectForRole(requestUrl, data.user.user_metadata?.role);
  } catch {
    return null;
  }
}

async function handleCallback(request: Request) {
  const requestUrl = new URL(request.url);
  const verificationCode = requestUrl.searchParams.get("code");
  if (!verificationCode) {
    return loginRedirect(requestUrl, humanizeProviderDenial(requestUrl));
  }
  const supabaseServerClient = await createSupabaseServerClient();
  const { error } = await supabaseServerClient.auth.exchangeCodeForSession(verificationCode);
  if (error) {
    const sessionRedirect = await dashboardRedirectForSession(requestUrl, supabaseServerClient);
    if (sessionRedirect) return sessionRedirect;
    return loginRedirect(requestUrl, "Sign-in session could not be established. Try again.");
  }
  const { data } = await supabaseServerClient.auth.getUser();
  if (!data.user) {
    return loginRedirect(requestUrl, "Sign-in completed but no session was found. Try again.");
  }
  const storedRedirect = dashboardRedirectForRole(requestUrl, data.user.user_metadata?.role);
  if (storedRedirect) return storedRedirect;
  const requestedPath = withoutTrailingSlash(requestUrl.searchParams.get("next") ?? "");
  if (isDashboardPath(requestedPath)) {
    const landingRole = requestedPath === studentDashboardPath ? "student" : "parent";
    try {
      const { error: persistError } = await supabaseServerClient.auth.updateUser({
        data: { role: landingRole },
      });
      if (persistError) {
        return loginRedirect(requestUrl, "We could not save your account type. Try again.");
      }
    } catch {
      return loginRedirect(requestUrl, "We could not save your account type. Try again.");
    }
    return NextResponse.redirect(new URL(requestedPath, requestUrl.origin));
  }
  return loginRedirect(
    requestUrl,
    "We could not tell whether this is a student or parent account. Choose one to continue.",
  );
}

export async function GET(request: Request) {
  try {
    return await handleCallback(request);
  } catch {
    return loginRedirect(
      new URL(request.url),
      "School sign-in could not be completed. Try again.",
    );
  }
}
