"use client";

import { useEffect, useState } from "react";

const COOLDOWN_SECONDS = 30;

interface ResendButtonProps {
  onResend: () => Promise<void> | void;
  label?: string;
}

/** Resend action with a 30s cooldown timer. Starts cooling immediately. */
export default function ResendButton({
  onResend,
  label = "Resend email",
}: ResendButtonProps) {
  const [secondsLeft, setSecondsLeft] = useState(COOLDOWN_SECONDS);
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (secondsLeft <= 0) return;
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [secondsLeft]);

  async function handleClick() {
    if (secondsLeft > 0 || sending) return;
    setSending(true);
    try {
      await onResend();
    } finally {
      setSending(false);
      setSecondsLeft(COOLDOWN_SECONDS);
    }
  }

  const cooling = secondsLeft > 0;
  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={cooling || sending}
      className="flex h-[52px] w-full items-center justify-center rounded-xl border border-stone-300 text-base font-semibold text-stone-900 transition-colors hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-blue-dark disabled:cursor-not-allowed disabled:opacity-60"
    >
      {sending
        ? "Sending…"
        : cooling
          ? `${label} (${secondsLeft}s)`
          : label}
    </button>
  );
}
