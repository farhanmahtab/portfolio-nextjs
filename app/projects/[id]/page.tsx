import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectStructuredData } from "@/components/seo/StructuredData";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { LinkButton } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { StatusDot } from "@/components/ui/StatusDot";
import {
  getNextProject,
  getProjectById,
  PROJECTS,
} from "@/lib/data/projects";
import { buildProjectMetadata } from "@/lib/seo/metadata";

interface ProjectPageProps {
  params: Promise<{ id: string }>;
}

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ id: project.id }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { id } = await params;
  const project = getProjectById(id);
  if (!project) return {};
  return buildProjectMetadata(project);
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { id } = await params;
  const project = getProjectById(id);

  if (!project) {
    notFound();
  }

  const nextProject = getNextProject(project.id);

  return (
    <article className="py-12 md:py-20">
      <ProjectStructuredData project={project} />
      <Container>
        <Link
          href="/#projects"
          className="inline-flex items-center gap-2 text-sm text-ink-2 transition-colors duration-[140ms] ease-[var(--ease-ui)] hover:text-ink"
        >
          <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
          Back to projects
        </Link>

        <header className="mt-8 border-b border-line pb-8">
          <p className="flex items-center gap-2 font-mono text-xs leading-4 text-ink-3">
            <StatusDot live={project.isLive} />
            {project.status}
          </p>

          <h1 className="mt-4 text-4xl font-medium leading-[1.08] tracking-[-0.025em] text-ink md:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-[44rem] text-[17px] leading-7 text-ink-2">
            {project.shortDesc}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            {project.isLive && project.projectURL ? (
              <LinkButton href={project.projectURL} variant="primary" external>
                <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
                {project.liveLabel ?? "Live demo"}
              </LinkButton>
            ) : null}
            {project.githubURL ? (
              <LinkButton
                href={project.githubURL}
                variant={project.isLive ? "secondary" : "primary"}
                external
              >
                <GitHubIcon />
                Source code
              </LinkButton>
            ) : null}
            {!project.isLive && !project.githubURL ? (
              <span className="font-mono text-xs text-ink-3">
                Private client production system — no public link available.
              </span>
            ) : null}
          </div>
        </header>

        <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-14">
          <div className="rounded-2xl border border-line bg-surface p-2">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-line bg-raised">
              <Image
                src={project.image}
                alt={`${project.title} screenshot`}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 640px"
                className="object-cover object-top"
              />
            </div>
          </div>

          <div>
            <section>
              <h2 className="font-mono text-xs font-normal leading-4 text-ink-3">
                Overview
              </h2>
              <p className="mt-3 text-base leading-7 text-ink-2">
                {project.longDesc}
              </p>
            </section>

            {project.features.length > 0 ? (
              <section className="mt-8">
                <h2 className="font-mono text-xs font-normal leading-4 text-ink-3">
                  Key features
                </h2>
                <ul className="mt-3 divide-y divide-line border-y border-line">
                  {project.features.map((feature) => (
                    <li
                      key={feature}
                      className="py-3 text-[15px] leading-[22px] text-ink-2"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            <section className="mt-8">
              <h2 className="font-mono text-xs font-normal leading-4 text-ink-3">
                Stack
              </h2>
              <div className="tag-list mt-3 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs leading-5 text-ink-2">
                {project.techStack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </section>
          </div>
        </div>

        <nav
          aria-label="Next project"
          className="mt-16 flex items-center justify-between border-t border-line pt-8"
        >
          <span className="font-mono text-xs text-ink-3">Next project</span>
          <Link
            href={`/projects/${nextProject.id}`}
            className="inline-flex items-center gap-2 text-lg font-medium text-ink transition-colors hover:text-accent"
          >
            {nextProject.title}
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Link>
        </nav>
      </Container>
    </article>
  );
}
