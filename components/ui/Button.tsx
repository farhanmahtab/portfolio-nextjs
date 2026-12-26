import Link from "next/link";
import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  ReactNode,
} from "react";

type ButtonVariant = "primary" | "secondary" | "ghost";
type ButtonSize = "sm" | "md";

const BASE =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-[color,background-color,border-color,transform] duration-[140ms] ease-[var(--ease-ui)] active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50";

const VARIANTS: Record<ButtonVariant, string> = {
  primary:
    "bg-btn-bg text-btn-fg shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] hover:bg-btn-bg-hover",
  secondary:
    "bg-raised text-ink border border-line-strong hover:border-ink-3",
  ghost:
    "bg-transparent text-ink-2 border border-line hover:bg-raised hover:text-ink",
};

const SIZES: Record<ButtonSize, string> = {
  sm: "h-9 rounded-lg px-4 text-sm",
  md: "h-11 rounded-[10px] px-5 text-[15px]",
};

export function buttonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className = "",
) {
  return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  className = "",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClasses(variant, size, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface LinkButtonProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  external?: boolean;
  children: ReactNode;
}

export function LinkButton({
  href,
  variant = "primary",
  size = "md",
  external = false,
  className = "",
  children,
  ...props
}: LinkButtonProps) {
  const classes = buttonClasses(variant, size, className);
  if (external || href.startsWith("mailto:") || props.download !== undefined) {
    return (
      <a
        href={href}
        className={classes}
        {...(external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : undefined)}
        {...props}
      >
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes} {...props}>
      {children}
    </Link>
  );
}

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  children: ReactNode;
}

export function IconButton({
  label,
  className = "",
  type = "button",
  children,
  ...props
}: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line text-ink-2 transition-[color,background-color,transform] duration-[140ms] ease-[var(--ease-ui)] hover:bg-raised hover:text-ink active:scale-[0.98] ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}
