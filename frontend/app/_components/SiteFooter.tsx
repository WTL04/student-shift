export default function SiteFooter() {
  return (
    <footer className="safe-bottom border-t border-black/10 bg-white">
      <div className="mx-auto flex w-full max-w-5xl flex-col items-center gap-2 px-4 py-6 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm font-semibold">StudentShift</p>
        <p className="text-sm text-ink/60">
          Student services for individuals and families. Light mode, mobile first.
        </p>
      </div>
    </footer>
  );
}
