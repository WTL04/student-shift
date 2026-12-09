import type {
  LoginInput,
  ParentSignupInput,
  StudentSignupInput,
} from "./types";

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
