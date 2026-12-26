interface StatusDotProps {
  live?: boolean;
  className?: string;
}

export function StatusDot({ live = false, className = "" }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 shrink-0 rounded-full ${
        live ? "bg-accent" : "bg-ink-3"
      } ${className}`}
    />
  );
}
