interface StudentServicePresetIconProps {
  iconKey: string;
  className?: string;
}

function renderPresetIcon(iconKey: string) {
  switch (iconKey) {
    case "dog_walking":
      return (
        <>
          <ellipse cx="12" cy="15.5" rx="3.5" ry="2.8" />
          <circle cx="7.5" cy="10.5" r="1.4" />
          <circle cx="12" cy="9" r="1.4" />
          <circle cx="16.5" cy="10.5" r="1.4" />
        </>
      );
    case "moving":
      return (
        <>
          <path d="M3 8.5 12 4l9 4.5-9 4.5-9-4.5Z" />
          <path d="M3 8.5v7L12 20l9-4.5v-7" />
          <path d="M12 13v7" />
        </>
      );
    case "tutoring":
      return (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21.5v-16Z" />
          <path d="M4 19a2 2 0 0 1 2-2h14" />
          <path d="M8 7h8M8 11h6" />
        </>
      );
    default:
      return (
        <path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" />
      );
  }
}

export default function StudentServicePresetIcon({
  iconKey,
  className = "h-5 w-5 shrink-0",
}: StudentServicePresetIconProps) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      {renderPresetIcon(iconKey)}
    </svg>
  );
}
