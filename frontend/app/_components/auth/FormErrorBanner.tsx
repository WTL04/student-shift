interface FormErrorBannerProps {
  message: string;
  onDismiss?: () => void;
}

export default function FormErrorBanner({ message, onDismiss }: FormErrorBannerProps) {
  return (
    <div
      role="alert"
      className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-800"
    >
      <span>{message}</span>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss error"
          className="shrink-0 font-semibold underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-800"
        >
          Dismiss
        </button>
      ) : null}
    </div>
  );
}
