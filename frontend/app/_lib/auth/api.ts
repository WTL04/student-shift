import type {
  LoginInput,
  ParentSignupInput,
  StudentSignupInput,
} from "./types";

/**
 * Backend stubs — frontend-only placeholders.
 * Each resolves after a short delay so the full UI flow
 * (form -> check inbox -> verify phone) is demoable.
 *
 * TODO(you): replace bodies with real fetch calls to your backend.
 * Keep the signatures; the forms already handle submitting /
 * success / server-error states around them.
 */

const STUB_DELAY_MS = 600;

function delay(ms = STUB_DELAY_MS): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function submitStudentSignup(
  _input: StudentSignupInput,
): Promise<void> {
  void _input;
  await delay();
}

export async function submitParentSignup(
  _input: ParentSignupInput,
): Promise<void> {
  void _input;
  await delay();
}

export async function sendLoginLink(_input: LoginInput): Promise<void> {
  void _input;
  await delay();
}

export async function resendEmailLink(_email: string): Promise<void> {
  void _email;
  await delay();
}

export async function verifyPhoneCode(
  _phone: string,
  _code: string,
): Promise<void> {
  void _phone;
  void _code;
  await delay();
}

export async function resendPhoneCode(_phone: string): Promise<void> {
  void _phone;
  await delay();
}
