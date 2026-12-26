import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PROFILE } from "@/lib/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-line bg-bg-deep py-6 text-[13px] text-ink-3">
      <Container className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <span>
          {PROFILE.fullName} · {PROFILE.location}
        </span>
        <div className="flex items-center gap-6">
          <a
            href={PROFILE.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-2 transition-colors hover:text-ink"
          >
            GitHub
          </a>
          <a
            href={PROFILE.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-2 transition-colors hover:text-ink"
          >
            LinkedIn
          </a>
          <Link
            href="/#main-content"
            className="text-ink-2 transition-colors hover:text-ink"
          >
            Back to top
          </Link>
        </div>
      </Container>
    </footer>
  );
}
