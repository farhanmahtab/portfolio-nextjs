import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { FactList } from "@/components/ui/FactList";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROFILE } from "@/lib/data/profile";
import profileImage from "@/public/asset/profile_image.jpeg";

export function AboutSection() {
  return (
    <section id="about" className="border-t border-line py-16 md:py-24">
      <Reveal>
        <Container>
          <SectionHeader index="03" title="About" />

          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
            <div>
              {PROFILE.about.paragraphs.map((text) => (
                <p
                  key={text.slice(0, 24)}
                  className="max-w-[38rem] text-[17px] leading-7 text-ink-2"
                >
                  {text}
                </p>
              ))}

              <p className="mt-5 max-w-[38rem] text-[17px] leading-7 text-ink-2">
                Most recently I built a document pipeline at{" "}
                <a
                  href={PROFILE.companies.sazim.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {PROFILE.companies.sazim.name}
                </a>
                , with OCR, embeddings and
                sub-100ms semantic search, and a vehicle valuation product at{" "}
                <a
                  href={PROFILE.companies.bizmotion.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {PROFILE.companies.bizmotion.name}
                </a>
                . Before that I grew from intern to associate team lead at{" "}
                <a
                  href={PROFILE.companies.shellbeehaken.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-ink underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {PROFILE.companies.shellbeehaken.name}
                </a>
                , where I shipped real-time messaging, payment batches on AWS
                Lambda and microservices, and mentored newer engineers.
              </p>

              <FactList items={PROFILE.about.facts} className="mt-10" />
            </div>

            <figure className="max-w-[320px] rounded-2xl border border-line bg-surface p-2">
              <Image
                src={profileImage}
                alt={`Portrait of ${PROFILE.fullName}`}
                width={560}
                height={700}
                sizes="320px"
                className="aspect-[4/5] h-auto w-full rounded-lg object-cover object-[50%_20%]"
              />
            </figure>
          </div>
        </Container>
      </Reveal>
    </section>
  );
}
