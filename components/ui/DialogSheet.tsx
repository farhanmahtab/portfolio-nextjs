"use client";

import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { IconButton } from "./Button";

interface DialogSheetProps {
  open: boolean;
  onClose: () => void;
  meta: string;
  titleId: string;
  closeLabel: string;
  className?: string;
  children: ReactNode;
}

export function DialogSheet({
  open,
  onClose,
  meta,
  titleId,
  closeLabel,
  className = "",
  children,
}: DialogSheetProps) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  return (
    <dialog
      ref={ref}
      className={`sheet ${className}`}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) {
          onClose();
        }
      }}
    >
      <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-surface py-3 pl-6 pr-3">
        <span className="font-mono text-xs text-ink-3">{meta}</span>
        <IconButton label={closeLabel} onClick={onClose}>
          <X className="h-4 w-4" strokeWidth={1.5} />
        </IconButton>
      </div>
      <div className="p-4 md:p-6">{children}</div>
    </dialog>
  );
}
