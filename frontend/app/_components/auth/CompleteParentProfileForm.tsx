"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { supabaseBrowserClient } from "@/app/_lib/supabase/client";
import { validateParentProfile } from "@/app/_lib/auth/validation";
import FormErrorBanner from "./FormErrorBanner";
import SubmitButton from "./SubmitButton";
import TextField from "./TextField";

interface CompleteParentProfileFormProps {
  fullName: string;
  userEmail: string;
}

export default function CompleteParentProfileForm({
  fullName,
  userEmail,
}: CompleteParentProfileFormProps) {
  const router = useRouter();
  const [zipCode, setZipCode] = useState("");
  const [error, setError] = useState<string | undefined>(undefined);
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (submittingRef.current || saved) return;
    const found = validateParentProfile({ zipCode });
    setError(found.zipCode);
    if (found.zipCode) return;
    setServerError(null);
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const { error } = await supabaseBrowserClient.auth.updateUser({
        data: { zip_code: zipCode.trim(), role: "parent" },
      });
      if (error) throw error;
      setSaved(true);
      router.refresh();
    } catch {
      setServerError("We could not save your profile. Try again.");
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {serverError ? <FormErrorBanner message={serverError} /> : null}
      {saved ? (
        <p role="status" className="text-sm text-stone-600">
          Saved. Loading your dashboard…
        </p>
      ) : null}

      <p className="text-base leading-7 text-stone-600">
        Signed in as{" "}
        <span className="font-semibold text-stone-900">{fullName || userEmail}</span>.
        One more detail to finish your profile.
      </p>

      <TextField
        id="profile-zip"
        label="ZIP code"
        type="text"
        inputMode="numeric"
        autoComplete="postal-code"
        placeholder="02139"
        maxLength={10}
        required
        value={zipCode}
        onChange={(e) => setZipCode(e.target.value)}
        onBlur={() => setError(validateParentProfile({ zipCode }).zipCode)}
        error={error}
        disabled={submitting || saved}
      />

      <SubmitButton loading={submitting} disabled={submitting || saved}>Finish profile</SubmitButton>
    </form>
  );
}
