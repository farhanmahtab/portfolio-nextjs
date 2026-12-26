"use client";

import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { NAV_ITEMS, PROFILE } from "@/lib/data/profile";
import { PROJECTS } from "@/lib/data/projects";

interface CommandItem {
  id: string;
  group: "Sections" | "Projects" | "Actions";
  label: string;
  meta: string;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const items = useMemo<CommandItem[]>(() => {
    const sectionItems: CommandItem[] = NAV_ITEMS.map((nav) => ({
      id: `sec-${nav.id}`,
      group: "Sections",
      label: nav.label,
      meta: nav.index,
      run: () => {
        const target = document.getElementById(nav.id);
        if (target) {
          target.scrollIntoView();
        } else {
          router.push(nav.href);
        }
      },
    }));

    const projectItems: CommandItem[] = PROJECTS.map((project) => ({
      id: `proj-${project.id}`,
      group: "Projects",
      label: project.title,
      meta: project.status.split(" · ")[0],
      run: () => router.push(`/projects/${project.id}`),
    }));

    const actionItems: CommandItem[] = [
      {
        id: "act-email",
        group: "Actions",
        label: "Copy email",
        meta: PROFILE.email,
        run: () => {
          void navigator.clipboard?.writeText(PROFILE.email);
        },
      },
      {
        id: "act-resume",
        group: "Actions",
        label: "Download resume",
        meta: "PDF",
        run: () => {
          window.open(PROFILE.resumeUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "act-theme",
        group: "Actions",
        label: "Switch theme",
        meta: "Dark / Light",
        run: () => setTheme(resolvedTheme === "dark" ? "light" : "dark"),
      },
    ];

    return [...sectionItems, ...projectItems, ...actionItems];
  }, [resolvedTheme, router, setTheme]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter((item) =>
      `${item.label} ${item.meta} ${item.group}`.toLowerCase().includes(q),
    );
  }, [items, query]);

  const close = useCallback(() => {
    onOpenChange(false);
    setQuery("");
    setActiveIndex(0);
  }, [onOpenChange]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      inputRef.current?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onOpenChange(!open);
        return;
      }

      if (e.key === "/" && !open) {
        const target = e.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        if (
          tag === "input" ||
          tag === "textarea" ||
          tag === "select" ||
          target?.isContentEditable ||
          document.querySelector("dialog[open]")
        ) {
          return;
        }
        e.preventDefault();
        onOpenChange(true);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onOpenChange]);

  const safeActiveIndex =
    filtered.length === 0 ? 0 : Math.min(activeIndex, filtered.length - 1);

  const runItem = (item: CommandItem | undefined) => {
    if (!item) return;
    close();
    item.run();
  };

  let lastGroup = "";

  return (
    <dialog
      ref={dialogRef}
      className="sheet cmd-sheet"
      aria-label="Quick jump"
      onClose={close}
      onClick={(e) => {
        if (e.target === dialogRef.current) close();
      }}
    >
      <div className="flex h-14 shrink-0 items-center gap-3 border-b border-line px-4 text-ink-3">
        <Search className="h-4 w-4 shrink-0" strokeWidth={1.5} />
        <input
          ref={inputRef}
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdk-listbox"
          aria-autocomplete="list"
          aria-label="Quick jump"
          placeholder="Search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              if (filtered.length) {
                setActiveIndex((safeActiveIndex + 1) % filtered.length);
              }
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              if (filtered.length) {
                setActiveIndex(
                  (safeActiveIndex - 1 + filtered.length) % filtered.length,
                );
              }
            } else if (e.key === "Enter") {
              e.preventDefault();
              runItem(filtered[safeActiveIndex]);
            }
          }}
          className="h-full min-w-0 flex-1 bg-transparent text-base text-ink outline-none placeholder:text-ink-3"
        />
        <kbd className="rounded border border-line-strong bg-bg px-1.5 font-mono text-[11px] leading-4 text-ink-3">
          Esc
        </kbd>
      </div>

      <ul
        id="cmdk-listbox"
        role="listbox"
        aria-label="Results"
        className="flex-1 overflow-auto p-2"
      >
        {filtered.length === 0 ? (
          <li className="px-4 py-6 text-sm text-ink-3">No matching items.</li>
        ) : (
          filtered.map((item, idx) => {
            const showGroup = item.group !== lastGroup;
            lastGroup = item.group;
            const selected = idx === safeActiveIndex;
            return (
              <li key={item.id} role="presentation">
                {showGroup ? (
                  <div className="px-2 pb-1 pt-3 font-mono text-xs leading-4 text-ink-3">
                    {item.group}
                  </div>
                ) : null}
                <button
                  type="button"
                  role="option"
                  aria-selected={selected}
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => runItem(item)}
                  className={`flex h-10 w-full items-center justify-between gap-3 rounded-lg px-2 text-left text-[15px] transition-colors duration-[120ms] ${
                    selected
                      ? "bg-raised text-ink"
                      : "text-ink-2 hover:bg-raised hover:text-ink"
                  }`}
                >
                  <span className="truncate">{item.label}</span>
                  <span className="shrink-0 font-mono text-xs text-ink-3">
                    {item.meta}
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>

      <div className="flex shrink-0 gap-4 border-t border-line px-4 py-3 text-xs leading-4 text-ink-3">
        <span className="inline-flex items-center gap-1.5">
          <kbd className="rounded border border-line-strong bg-bg px-1.5 font-mono text-[11px] leading-4">
            ↑
          </kbd>
          <kbd className="rounded border border-line-strong bg-bg px-1.5 font-mono text-[11px] leading-4">
            ↓
          </kbd>
          move
        </span>
        <span className="inline-flex items-center gap-1.5">
          <kbd className="rounded border border-line-strong bg-bg px-1.5 font-mono text-[11px] leading-4">
            Enter
          </kbd>
          open
        </span>
      </div>
    </dialog>
  );
}
