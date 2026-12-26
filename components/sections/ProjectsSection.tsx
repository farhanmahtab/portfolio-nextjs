"use client";

import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { DialogSheet } from "@/components/ui/DialogSheet";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  PROJECT_FILTERS,
  PROJECTS,
  type Project,
  type ProjectCategory,
} from "@/lib/data/projects";
import { ProjectCard } from "./ProjectCard";

type FilterValue = "all" | ProjectCategory;

export function ProjectsSection() {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const visibleProjects =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(filter));

  const countFor = (id: FilterValue) =>
    id === "all"
      ? PROJECTS.length
      : PROJECTS.filter((p) => p.categories.includes(id)).length;

  return (
    <section id="projects" className="border-t border-line py-16 md:py-24">
      <Reveal>
        <Container>
          <SectionHeader
            index="01"
            title="Selected work"
            subtitle="Six products across Rails, Next.js and Node. Open any card for the stack, features and links."
          />

          <div
            role="group"
            aria-label="Filter projects"
            className="mb-6 flex flex-wrap items-center gap-2"
          >
            {PROJECT_FILTERS.map((opt) => {
              const pressed = filter === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={pressed}
                  onClick={() => setFilter(opt.id)}
                  className={`inline-flex h-8 items-center gap-2 rounded-lg border px-3 text-sm transition-[color,background-color,border-color] duration-[140ms] ease-[var(--ease-ui)] ${
                    pressed
                      ? "border-line-strong bg-raised text-ink"
                      : "border-line text-ink-2 hover:bg-raised hover:text-ink"
                  }`}
                >
                  {opt.label}
                  <span className="font-mono text-xs tabular-nums text-ink-3">
                    {countFor(opt.id)}
                  </span>
                </button>
              );
            })}
            <span
              aria-live="polite"
              className="w-full font-mono text-xs tabular-nums text-ink-3 md:ml-auto md:w-auto"
            >
              Showing {visibleProjects.length} of {PROJECTS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
            {visibleProjects.map((project) => (
              <ProjectCard
                key={project.id}
                project={project}
                onOpenCase={setActiveProject}
              />
            ))}
          </div>
        </Container>
      </Reveal>

      <DialogSheet
        open={activeProject !== null}
        onClose={() => setActiveProject(null)}
        meta={activeProject?.status ?? "Case study"}
        titleId="case-study-title"
        closeLabel="Close case study"
      >
        {activeProject ? (
          <div>
            <div className="relative mb-6 aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-raised">
              <Image
                src={activeProject.image}
                alt={`${activeProject.title} screenshot`}
                fill
                sizes="(max-width: 768px) 100vw, 712px"
                className="object-cover object-top"
              />
            </div>

            <h3
              id="case-study-title"
              className="text-[28px] font-medium leading-8 tracking-[-0.02em] text-ink"
            >
              {activeProject.title}
            </h3>

            <p className="mt-3 text-base leading-6 text-ink-2">
              {activeProject.longDesc}
            </p>

            {activeProject.features.length > 0 ? (
              <div className="mt-7">
                <h4 className="mb-3 font-mono text-xs font-normal leading-4 text-ink-3">
                  Key features
                </h4>
                <ul className="divide-y divide-line border-y border-line">
                  {activeProject.features.map((feature) => (
                    <li key={feature} className="py-3 text-ink-2">
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="mt-7">
              <h4 className="mb-3 font-mono text-xs font-normal leading-4 text-ink-3">
                Stack
              </h4>
              <div className="tag-list flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs leading-4 text-ink-3">
                {activeProject.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <LinkButton
                href={`/projects/${activeProject.id}`}
                variant="primary"
                size="sm"
                onClick={() => setActiveProject(null)}
              >
                Full case study
                <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
              </LinkButton>
              {activeProject.isLive && activeProject.projectURL ? (
                <LinkButton
                  href={activeProject.projectURL}
                  variant="secondary"
                  size="sm"
                  external
                >
                  <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                  {activeProject.liveLabel ?? "Live demo"}
                </LinkButton>
              ) : null}
              {activeProject.githubURL ? (
                <LinkButton
                  href={activeProject.githubURL}
                  variant="secondary"
                  size="sm"
                  external
                >
                  <GitHubIcon />
                  Source code
                </LinkButton>
              ) : null}
            </div>
          </div>
        ) : null}
      </DialogSheet>
    </section>
  );
}
