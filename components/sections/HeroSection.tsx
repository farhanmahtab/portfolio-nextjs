import { FileText } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { StatusDot } from "@/components/ui/StatusDot";
import { PROFILE } from "@/lib/data/profile";
import { ProductionSystemsPanel } from "./ProductionSystemsPanel";

export function HeroSection() {
  return (
    <section className="pb-16 pt-10 md:pb-24 md:pt-16">
      <Container className="grid grid-cols-1 items-center gap-12 lg:min-h-[min(640px,calc(100svh-120px))] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
        <div>
          <p
            className="rise flex items-center gap-2 font-mono text-xs leading-4 text-ink-3"
            style={{ ["--i" as string]: 0 }}
          >
            <StatusDot live />
            {PROFILE.role} · {PROFILE.location}
          </p>

          <h1
            className="rise mt-5 text-balance text-4xl font-medium leading-[1.06] tracking-[-0.025em] text-ink md:text-[56px] md:tracking-[-0.03em]"
            style={{ ["--i" as string]: 1 }}
          >
            {PROFILE.hero.headline}
          </h1>

          <p
            className="rise mt-6 max-w-[36rem] text-[17px] leading-[26px] text-ink-2 md:text-lg md:leading-7"
            style={{ ["--i" as string]: 2 }}
          >
            {PROFILE.hero.lede}
          </p>

          <div
            className="rise mt-8 flex flex-wrap gap-3"
            style={{ ["--i" as string]: 3 }}
          >
            <LinkButton
              href="#projects"
              variant="primary"
              className="flex-1 sm:flex-none"
            >
              View selected work
            </LinkButton>
            <LinkButton
              href={PROFILE.resumeUrl}
              variant="secondary"
              download
              className="flex-1 sm:flex-none"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              Download CV
            </LinkButton>
          </div>

          <div
            className="rise mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm"
            style={{ ["--i" as string]: 4 }}
          >
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-ink-2 transition-colors duration-[140ms] ease-[var(--ease-ui)] hover:text-ink"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-ink-2 transition-colors duration-[140ms] ease-[var(--ease-ui)] hover:text-ink"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <CopyEmailButton email={PROFILE.email} variant="inline" />
          </div>
        </div>

        <ProductionSystemsPanel />
      </Container>
    </section>
  );
}
