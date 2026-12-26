import { FileText, Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { CopyEmailButton } from "@/components/ui/CopyEmailButton";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROFILE } from "@/lib/data/profile";

export function ContactSection() {
  return (
    <section id="contact" className="border-t border-line py-16 md:py-24">
      <Reveal>
        <Container>
          <SectionHeader index="05" title="Contact" />

          <div className="grid grid-cols-1 items-end gap-8 md:grid-cols-[minmax(0,1fr)_auto] md:gap-12">
            <div>
              <h3 className="max-w-[22ch] text-balance text-[32px] font-medium leading-9 tracking-[-0.025em] text-ink md:text-[40px] md:leading-[44px]">
                {PROFILE.contact.headline}
              </h3>
              <p className="mt-4 max-w-[34rem] text-[17px] leading-7 text-ink-2">
                {PROFILE.contact.description}
              </p>
            </div>

            <div className="flex min-w-0 flex-col items-stretch gap-3 md:min-w-[280px]">
              <CopyEmailButton email={PROFILE.email} />
              <LinkButton href={`mailto:${PROFILE.email}`} variant="secondary">
                <Mail className="h-4 w-4" strokeWidth={1.5} />
                Send email
              </LinkButton>
              <span className="text-center font-mono text-[13px] tabular-nums text-ink-3">
                {PROFILE.email}
              </span>
            </div>
          </div>

          <div className="mt-12 flex flex-wrap gap-6 border-t border-line pt-6 text-sm">
            <a
              href={PROFILE.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
            >
              <GitHubIcon />
              GitHub
            </a>
            <a
              href={PROFILE.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
            >
              <LinkedInIcon />
              LinkedIn
            </a>
            <a
              href={PROFILE.resumeUrl}
              download
              className="inline-flex items-center gap-2 text-ink-2 transition-colors hover:text-ink"
            >
              <FileText className="h-4 w-4" strokeWidth={1.5} />
              Resume
            </a>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
