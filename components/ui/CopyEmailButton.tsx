"use client";

import { Check, Copy, Mail } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { buttonClasses } from "./Button";

interface CopyEmailButtonProps {
  email: string;
  variant?: "button" | "inline";
  className?: string;
}

export function CopyEmailButton({
  email,
  variant = "button",
  className = "",
}: CopyEmailButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "error">("idle");
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  async function handleCopy() {
    const finish = (next: "copied" | "error") => {
      setStatus(next);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setStatus("idle"), 2000);
    };

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(email);
        finish("copied");
        return;
      }
      throw new Error("Clipboard API unavailable");
    } catch {
      try {
        const textarea = document.createElement("textarea");
        textarea.value = email;
        textarea.setAttribute("readonly", "");
        textarea.style.cssText = "position:fixed;opacity:0";
        document.body.appendChild(textarea);
        textarea.select();
        const ok = document.execCommand("copy");
        document.body.removeChild(textarea);
        finish(ok ? "copied" : "error");
      } catch {
        finish("error");
      }
    }
  }

  const isCopied = status === "copied";
  const label =
    status === "copied"
      ? variant === "inline"
        ? "Copied to clipboard"
        : "Copied"
      : status === "error"
        ? "Copy failed"
        : variant === "inline"
          ? email
          : "Copy email";

  if (variant === "inline") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={`inline-flex items-center gap-2 text-sm text-ink-2 transition-colors duration-[140ms] ease-[var(--ease-ui)] hover:text-ink ${className}`}
      >
        {isCopied ? (
          <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
        ) : (
          <Mail className="h-4 w-4" strokeWidth={1.5} />
        )}
        <span aria-live="polite">{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={buttonClasses("primary", "md", className)}
    >
      {isCopied ? (
        <Check className="h-4 w-4 text-accent" strokeWidth={1.5} />
      ) : (
        <Copy className="h-4 w-4" strokeWidth={1.5} />
      )}
      <span aria-live="polite">{label}</span>
    </button>
  );
}
