export function Button({
  className,
  children,
  onClick,
  disabled,
  variant = "primary",
}: { className?: string; children: React.ReactNode; onClick?: () => void; disabled?: boolean; variant?: "primary" | "secondary" | "ghost" }) {
  const base = "inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-2 offset-2 focus-visible:ring-offset-2";
  const primary = "bg-primary text-primary-fixed hover:bg-primary-fixed hover:text-primary-fixed-variant shadow-[0_0_16px_rgba(99,102,241,0.45)] focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-2 disabled:opacity-40 disabled:cursor-not-allowed";
  const secondary = "rounded-md bg-surface border border-outline text-on-surface hover:bg-surface-bright transition-colors";
  const ghost = "rounded-full bg-transparent hover:bg-surface-bright hover:text-on-surface p-1.5";

  const btn = variant === "primary"
    ? primary
    : variant === "secondary"
    ? secondary
    : ghost;

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={cn(
        base,
        btn,
        className,
        disabled && "opacity-40 cursor-not-allowed"
      )}
    >
      {children}
    </button>
  );
}