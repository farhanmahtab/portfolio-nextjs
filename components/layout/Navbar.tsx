"use client";

import { Menu, Search, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { IconButton, LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { NAV_ITEMS, PROFILE } from "@/lib/data/profile";
import { CommandPalette } from "./CommandPalette";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let raf = 0;
    const updateProgress = () => {
      raf = 0;
      const el = progressRef.current;
      if (!el) return;
      const max = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight,
      );
      const ratio = Math.min(1, Math.max(0, window.scrollY / max));
      el.style.transform = `scaleX(${ratio.toFixed(4)})`;
    };

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(updateProgress);
    };

    updateProgress();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/" || !("IntersectionObserver" in window)) {
      return;
    }

    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px" },
    );

    for (const section of sections) observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  const currentActiveId =
    pathname === "/"
      ? activeId
      : pathname.startsWith("/projects")
        ? "projects"
        : "";

  return (
    <>
      <header className="sticky top-0 z-40 h-14 border-b border-line bg-[color-mix(in_srgb,var(--bg)_92%,transparent)] backdrop-blur-md">
        <Container className="flex h-full items-center gap-3 md:gap-8">
          <Link
            href="/"
            className="inline-flex shrink-0 items-center gap-2 text-base font-medium leading-none text-ink"
          >
            <span
              aria-hidden="true"
              className="grid h-5 w-5 place-items-center rounded-[4px] bg-ink font-mono text-[11px] font-medium text-bg"
            >
              {PROFILE.mark}
            </span>
            {PROFILE.shortName}
          </Link>

          <nav aria-label="Primary" className="ml-auto hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = currentActiveId === item.id;
                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      aria-current={isActive ? "true" : undefined}
                      className={`block rounded-lg px-3 py-1.5 text-sm transition-colors duration-[140ms] ease-[var(--ease-ui)] ${
                        isActive
                          ? "bg-raised text-ink"
                          : "text-ink-2 hover:bg-raised hover:text-ink"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-2 md:ml-0">
            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              aria-label="Quick jump"
              className="hidden h-9 items-center gap-2 rounded-lg border border-line pl-3 pr-2 text-sm text-ink-2 transition-[color,background-color,transform] duration-[140ms] ease-[var(--ease-ui)] hover:bg-raised hover:text-ink active:scale-[0.98] md:inline-flex"
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
              <kbd className="hidden rounded border border-line-strong bg-bg px-1.5 font-mono text-[11px] leading-4 text-ink-3 lg:inline">
                ⌘K
              </kbd>
            </button>

            <LinkButton
              href={PROFILE.resumeUrl}
              variant="secondary"
              size="sm"
              download
              className="hidden md:inline-flex"
            >
              Resume
            </LinkButton>

            <ThemeToggle />

            <IconButton
              label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((prev) => !prev)}
              className="md:hidden"
            >
              {menuOpen ? (
                <X className="h-4 w-4" strokeWidth={1.5} />
              ) : (
                <Menu className="h-4 w-4" strokeWidth={1.5} />
              )}
            </IconButton>
          </div>
        </Container>

        <div
          ref={progressRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] origin-left scale-x-0 bg-accent opacity-70"
        />

        {menuOpen ? (
          <nav
            id="mobile-nav"
            aria-label="Mobile"
            className="border-b border-line bg-bg px-5 pb-4 pt-2 md:hidden"
          >
            <ul className="divide-y divide-line">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className="block py-3 text-base text-ink-2 transition-colors hover:text-ink"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={PROFILE.resumeUrl}
                  download
                  onClick={() => setMenuOpen(false)}
                  className="block py-3 text-base text-ink"
                >
                  Download resume
                </a>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <CommandPalette open={cmdOpen} onOpenChange={setCmdOpen} />
    </>
  );
}
