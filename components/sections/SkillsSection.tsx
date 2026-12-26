"use client";

import Link from "next/link";
import { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  DEFAULT_SKILL_ID,
  getSkillById,
  SKILL_GROUPS,
} from "@/lib/data/skills";

export function SkillsSection() {
  const [selectedId, setSelectedId] = useState<string>(DEFAULT_SKILL_ID);
  const selected = getSkillById(selectedId) ?? SKILL_GROUPS[0].items[0];

  return (
    <section id="stack" className="border-t border-line py-16 md:py-24">
      <Reveal>
        <Container>
          <SectionHeader
            index="04"
            title="Skills"
            subtitle="Select a skill to see where I used it."
          />

          <div className="grid grid-cols-1 gap-y-8 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4 lg:gap-y-0">
            {SKILL_GROUPS.map((group, gIdx) => (
              <div
                key={group.title}
                className={`${
                  gIdx > 0
                    ? "border-t border-line pt-8 sm:border-t-0 sm:pt-0"
                    : ""
                } ${
                  gIdx % 2 === 1 ? "sm:border-l sm:border-line sm:pl-6" : ""
                } ${
                  gIdx > 0
                    ? "lg:border-l lg:border-line lg:pl-6"
                    : "lg:pl-0"
                } lg:pr-6`}
              >
                <h3 className="mb-4 font-mono text-xs font-normal leading-4 tracking-[0.01em] text-ink-3">
                  {group.title}
                </h3>
                <ul className="grid gap-1">
                  {group.items.map((skill) => {
                    const pressed = skill.id === selected.id;
                    return (
                      <li key={skill.id}>
                        <button
                          type="button"
                          aria-pressed={pressed}
                          onClick={() => setSelectedId(skill.id)}
                          className={`-mx-2 block w-[calc(100%+16px)] rounded-lg border px-2 py-1.5 text-left text-[15px] leading-5 transition-[color,background-color,border-color] duration-[140ms] ease-[var(--ease-ui)] ${
                            pressed
                              ? "border-line-strong bg-raised text-ink"
                              : "border-transparent text-ink-2 hover:bg-raised hover:text-ink"
                          }`}
                        >
                          {skill.name}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>

          <p
            key={selected.id}
            aria-live="polite"
            className="fade-in mt-10 flex min-h-[88px] flex-wrap items-baseline gap-x-4 gap-y-2 border-t border-line pt-5 text-[15px] leading-[22px] md:min-h-[68px]"
          >
            <strong className="font-medium text-ink">{selected.name}</strong>
            <span className="flex-[1_1_320px] text-ink-2">{selected.note}</span>
            <Link
              href={selected.href}
              className="text-ink-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-ink"
            >
              {selected.linkLabel}
            </Link>
          </p>
        </Container>
      </Reveal>
    </section>
  );
}
