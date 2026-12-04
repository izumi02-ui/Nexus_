export function Badge({
  className,
  children,
  variant = "default",
}: { className?: string; children: React.ReactNode; variant?: "default" | "error" | "success" }) {
  const colors = {
    default: "bg-surface text-on-surface border border-outline",
    error: "bg-error/10 border border-error text-error",
    success: "bg-success/10 border border-success text-success",
  };

  return (
    <span className={cn(
      "inline-flex items-center rounded-sm px-2 py-1 text-xs font-medium",
      colors[variant]
    )}>
      {children}
    </span>
  );
}