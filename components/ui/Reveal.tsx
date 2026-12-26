"use client";

import { useEffect, useRef, type ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  className?: string;
}

export function Reveal({ children, className = "" }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduced =
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced || !("IntersectionObserver" in window)) return;

    const reveal = () => {
      el.classList.remove("is-hidden");
    };

    const vh = window.innerHeight || 900;
    if (el.getBoundingClientRect().top <= vh * 0.95) return;

    el.classList.add("is-hidden");

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight
          ) {
            reveal();
            observer.disconnect();
            window.removeEventListener("scroll", onScroll);
          }
        }
      },
      { threshold: 0.01, rootMargin: "0px 0px -16px 0px" },
    );

    const onScroll = () => {
      if (el.getBoundingClientRect().top < (window.innerHeight || 900) * 0.98) {
        reveal();
        observer.disconnect();
        window.removeEventListener("scroll", onScroll);
      }
    };

    observer.observe(el);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div ref={ref} className={`reveal ${className}`}>
      {children}
    </div>
  );
}
