"use client";

import { useRouter } from "next/navigation";
import { useRef, useState } from "react";
import { supabaseBrowserClient } from "@/app/_lib/supabase/client";
import type { FieldErrors, StudentProfileInput } from "@/app/_lib/auth/types";
import {
  STUDENT_BIO_MAX_LENGTH,
  STUDENT_MAJOR_MAX_LENGTH,
  STUDENT_NAME_MAX_LENGTH,
  STUDENT_TOOLS_MAX_LENGTH,
  validateStudentProfile,
} from "@/app/_lib/auth/validation";
import {
  createEmptyStudentProfileInput,
  formatTaskerSinceDate,
} from "@/app/_lib/profile/studentProfile";
import FormErrorBanner from "./FormErrorBanner";
import SubmitButton from "./SubmitButton";
import TextAreaField from "./TextAreaField";
import TextField from "./TextField";
import VehicleTypeSelector from "./VehicleTypeSelector";

interface CompleteStudentProfileFormProps {
  fullName: string;
  schoolEmail: string;
  initialProfile?: StudentProfileInput;
  maximumDateOfBirth: string;
  saveSuccessRedirectPath?: string;
}

function formatProfileSaveError(saveError: unknown): string {
  if (typeof saveError === "object" && saveError !== null) {
    const errorRecord = saveError as Record<string, unknown>;
    const messageParts = [
      typeof errorRecord.message === "string" ? errorRecord.message : null,
      typeof errorRecord.code === "string" ? `(${errorRecord.code})` : null,
      typeof errorRecord.details === "string" && errorRecord.details
        ? errorRecord.details
        : null,
      typeof errorRecord.hint === "string" && errorRecord.hint
        ? `Hint: ${errorRecord.hint}`
        : null,
    ].filter(Boolean);
    if (messageParts.length > 0) return messageParts.join(" ");
  }
  return saveError instanceof Error ? saveError.message : "Unknown error";
}

export default function CompleteStudentProfileForm({
  fullName,
  schoolEmail,
  initialProfile,
  maximumDateOfBirth,
  saveSuccessRedirectPath,
}: CompleteStudentProfileFormProps) {
  const router = useRouter();
  const [profileInput, setProfileInput] = useState<StudentProfileInput>(
    initialProfile ?? createEmptyStudentProfileInput(),
  );
  const [fieldErrors, setFieldErrors] = useState<FieldErrors<StudentProfileInput>>({});
  const [submitting, setSubmitting] = useState(false);
  const [saved, setSaved] = useState(false);
  const [serverError, setServerError] = useState<string | null>(null);
  const submittingRef = useRef(false);

  function updateProfileField<FieldName extends keyof StudentProfileInput>(
    fieldName: FieldName,
    fieldValue: StudentProfileInput[FieldName],
  ) {
    setProfileInput((previousProfileInput) => ({
      ...previousProfileInput,
      [fieldName]: fieldValue,
    }));
    setFieldErrors((previousFieldErrors) => ({
      ...previousFieldErrors,
      [fieldName]: undefined,
    }));
  }

  function validateFieldOnBlur(fieldName: keyof StudentProfileInput) {
    const foundErrors = validateStudentProfile(profileInput);
    setFieldErrors((previousFieldErrors) => ({
      ...previousFieldErrors,
      [fieldName]: foundErrors[fieldName],
    }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (submittingRef.current || saved) return;
    const foundErrors = validateStudentProfile(profileInput);
    setFieldErrors(foundErrors);
    if (Object.keys(foundErrors).length > 0) return;
    setServerError(null);
    submittingRef.current = true;
    setSubmitting(true);
    try {
      const { data: userData, error: userError } = await supabaseBrowserClient.auth.getUser();
      if (userError) throw userError;
      const signedInUser = userData.user;
      if (!signedInUser) throw new Error("No signed-in user.");

      const { error: profileSaveError } = await supabaseBrowserClient
        .from("profiles")
        .upsert(
          {
            id: signedInUser.id,
            first_name: profileInput.firstName.trim(),
            last_name: profileInput.lastName.trim(),
            email: signedInUser.email ?? "",
            date_of_birth: profileInput.dateOfBirth,
            phone: profileInput.phoneNumber.trim(),
          },
          { onConflict: "id" },
        );
      if (profileSaveError) throw profileSaveError;

      const { error: studentProfileSaveError } = await supabaseBrowserClient
        .from("student_profiles")
        .upsert(
          {
            user_id: signedInUser.id,
            major: profileInput.major.trim(),
            grad_year: Number(profileInput.graduationYear.trim()),
            bio: profileInput.bio.trim() || null,
            vehicles: profileInput.vehicles,
            tools: profileInput.tools.trim() || null,
            tasker_since: formatTaskerSinceDate(signedInUser.created_at),
          },
          { onConflict: "user_id" },
        );
      if (studentProfileSaveError) throw studentProfileSaveError;

      setSaved(true);
      if (saveSuccessRedirectPath) {
        router.replace(saveSuccessRedirectPath);
      } else {
        router.refresh();
      }
    } catch (saveError) {
      console.error("Student profile save failed", saveError);
      setServerError(
        `We could not save your profile. ${formatProfileSaveError(saveError)}`,
      );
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
        <span className="font-semibold text-stone-900">{fullName || schoolEmail}</span>.
        A few details so parents know who they are hiring.
      </p>

      <TextField
        id="profile-first-name"
        label="First name"
        type="text"
        autoComplete="given-name"
        maxLength={STUDENT_NAME_MAX_LENGTH}
        required
        value={profileInput.firstName}
        onChange={(event) => updateProfileField("firstName", event.target.value)}
        onBlur={() => validateFieldOnBlur("firstName")}
        error={fieldErrors.firstName}
        disabled={submitting || saved}
      />

      <TextField
        id="profile-last-name"
        label="Last name"
        type="text"
        autoComplete="family-name"
        maxLength={STUDENT_NAME_MAX_LENGTH}
        required
        value={profileInput.lastName}
        onChange={(event) => updateProfileField("lastName", event.target.value)}
        onBlur={() => validateFieldOnBlur("lastName")}
        error={fieldErrors.lastName}
        disabled={submitting || saved}
      />

      <TextField
        id="profile-date-of-birth"
        label="Date of birth"
        type="date"
        autoComplete="bday"
        max={maximumDateOfBirth}
        required
        value={profileInput.dateOfBirth}
        onChange={(event) => updateProfileField("dateOfBirth", event.target.value)}
        onBlur={() => validateFieldOnBlur("dateOfBirth")}
        error={fieldErrors.dateOfBirth}
        disabled={submitting || saved}
      />

      <TextField
        id="profile-phone-number"
        label="Phone number"
        type="tel"
        inputMode="tel"
        autoComplete="tel"
        placeholder="(555) 123-4567"
        maxLength={20}
        required
        value={profileInput.phoneNumber}
        onChange={(event) => updateProfileField("phoneNumber", event.target.value)}
        onBlur={() => validateFieldOnBlur("phoneNumber")}
        error={fieldErrors.phoneNumber}
        helperText="10-digit US number. Parents use this to coordinate a gig."
        disabled={submitting || saved}
      />

      <TextField
        id="profile-major"
        label="Major"
        type="text"
        autoComplete="off"
        placeholder="Computer Science"
        maxLength={STUDENT_MAJOR_MAX_LENGTH}
        required
        value={profileInput.major}
        onChange={(event) => updateProfileField("major", event.target.value)}
        onBlur={() => validateFieldOnBlur("major")}
        error={fieldErrors.major}
        disabled={submitting || saved}
      />

      <TextField
        id="profile-graduation-year"
        label="Graduation year"
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder="2027"
        maxLength={4}
        required
        value={profileInput.graduationYear}
        onChange={(event) => updateProfileField("graduationYear", event.target.value)}
        onBlur={() => validateFieldOnBlur("graduationYear")}
        error={fieldErrors.graduationYear}
        disabled={submitting || saved}
      />

      <TextAreaField
        id="profile-bio"
        label="Bio"
        placeholder="Tell parents what you are good at and how you like to help."
        maxLength={STUDENT_BIO_MAX_LENGTH}
        value={profileInput.bio}
        onChange={(event) => updateProfileField("bio", event.target.value)}
        onBlur={() => validateFieldOnBlur("bio")}
        error={fieldErrors.bio}
        helperText={`Optional. ${profileInput.bio.length}/${STUDENT_BIO_MAX_LENGTH} characters.`}
        disabled={submitting || saved}
      />

      <VehicleTypeSelector
        selectedVehicleTypes={profileInput.vehicles}
        onChange={(selectedVehicleTypes) =>
          updateProfileField("vehicles", selectedVehicleTypes)
        }
        error={fieldErrors.vehicles}
        disabled={submitting || saved}
      />

      <TextField
        id="profile-tools"
        label="Tools"
        type="text"
        autoComplete="off"
        placeholder="Drill, ladder, cleaning supplies"
        maxLength={STUDENT_TOOLS_MAX_LENGTH}
        value={profileInput.tools}
        onChange={(event) => updateProfileField("tools", event.target.value)}
        onBlur={() => validateFieldOnBlur("tools")}
        error={fieldErrors.tools}
        helperText="Optional. List anything you can bring to a gig, separated by commas."
        disabled={submitting || saved}
      />

      <SubmitButton loading={submitting} disabled={submitting || saved}>
        Finish profile
      </SubmitButton>
    </form>
  );
}
