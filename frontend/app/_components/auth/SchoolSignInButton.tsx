"use client";

import { useEffect, useRef, useState } from "react";
import { supabaseBrowserClient } from "@/app/_lib/supabase/client";
import FormErrorBanner from "./FormErrorBanner";
import SubmitButton from "./SubmitButton";

interface SchoolSignInButtonProps {
  label: string;
  nextPath: "/student" | "/parent";
  onAttemptStart?: () => void;
}

export default function SchoolSignInButton({ label, nextPath, onAttemptStart }: SchoolSignInButtonProps) {
  const [serverError, setServerError] = useState<string | null>(null);
  const [starting, setStarting] = useState(false);
  const startingRef = useRef(false);

  useEffect(() => {
    const resetAttemptState = () => {
      startingRef.current = false;
      setStarting(false);
      setServerError(null);
    };
    window.addEventListener("pageshow", resetAttemptState);
    return () => window.removeEventListener("pageshow", resetAttemptState);
  }, []);

  async function handleSignIn() {
    if (startingRef.current) return;
    startingRef.current = true;
    setStarting(true);
    setServerError(null);
    onAttemptStart?.();
    try {
      const { error } = await supabaseBrowserClient.auth.signInWithOAuth({
        provider: "azure",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${nextPath}`,
        },
      });
      if (error) throw error;
    } catch {
      startingRef.current = false;
      setServerError("School sign-in could not start. Try again.");
      setStarting(false);
    }
  }

  return (
    <div className="space-y-5">
      {serverError ? <FormErrorBanner message={serverError} /> : null}
      <SubmitButton type="button" loading={starting} onClick={handleSignIn}>
        {label}
      </SubmitButton>
    </div>
  );
}
