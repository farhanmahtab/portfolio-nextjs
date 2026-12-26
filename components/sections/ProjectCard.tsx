import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { GitHubIcon } from "@/components/ui/BrandIcons";
import { Button, LinkButton } from "@/components/ui/Button";
import { StatusDot } from "@/components/ui/StatusDot";
import type { Project } from "@/lib/data/projects";

interface ProjectCardProps {
  project: Project;
  onOpenCase: (project: Project) => void;
}

export function ProjectCard({ project, onOpenCase }: ProjectCardProps) {
  const isFeatured = Boolean(project.featured);
  const visibleTags = project.techStack.slice(0, isFeatured ? 5 : 4);
  const remainingCount = project.techStack.length - visibleTags.length;

  return (
    <article
      className={`flex flex-col rounded-2xl border border-line bg-surface p-2 transition-colors duration-[140ms] ease-[var(--ease-ui)] hover:border-line-strong ${
        isFeatured ? "lg:col-span-2 lg:flex-row lg:gap-2" : ""
      }`}
    >
      <button
        type="button"
        onClick={() => onOpenCase(project)}
        aria-label={`Open case study: ${project.title}`}
        className={`relative block w-full overflow-hidden rounded-lg border border-line bg-raised ${
          isFeatured
            ? "aspect-[16/10] lg:min-h-[320px] lg:flex-[1.25_1_0] lg:aspect-auto"
            : "aspect-[16/10]"
        }`}
      >
        <Image
          src={project.image}
          alt={`${project.title} screenshot`}
          fill
          sizes={
            isFeatured
              ? "(max-width: 1024px) 100vw, 600px"
              : "(max-width: 768px) 100vw, 520px"
          }
          className="object-cover object-top"
          priority={isFeatured}
        />
      </button>

      <div
        className={`flex flex-1 flex-col ${
          isFeatured ? "px-2 pb-2 pt-4 lg:flex-[1_1_0] lg:p-6 lg:pb-4 lg:pl-4" : "px-2 pb-2 pt-4"
        }`}
      >
        <p className="flex items-center gap-2 font-mono text-xs leading-4 text-ink-3">
          <StatusDot live={project.isLive} />
          {project.status}
        </p>

        <h3
          className={`mt-2 font-medium tracking-[-0.01em] text-ink ${
            isFeatured ? "text-[28px] leading-8" : "text-xl leading-7"
          }`}
        >
          {project.title}
        </h3>

        <p
          className={`mt-2 text-ink-2 ${
            isFeatured ? "text-base leading-6" : "text-[15px] leading-[22px]"
          }`}
        >
          {project.shortDesc}
        </p>

        <div className="tag-list mt-4 flex flex-wrap gap-x-2 gap-y-1 font-mono text-xs leading-4 text-ink-3">
          {visibleTags.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
          {remainingCount > 0 ? <span>+{remainingCount}</span> : null}
        </div>

        {project.highlights?.length ? (
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-4 border-t border-line pt-5">
            {project.highlights.map((item) => (
              <div key={item.label} className="flex flex-col gap-1">
                <strong className="text-[22px] font-medium leading-6 tabular-nums text-ink">
                  {item.value}
                </strong>
                <span className="text-xs leading-4 text-ink-3">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        ) : null}

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-5">
          <Button
            variant="primary"
            size="sm"
            onClick={() => onOpenCase(project)}
          >
            Case study
            <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
          </Button>
          {project.isLive && project.projectURL ? (
            <LinkButton
              href={project.projectURL}
              variant="secondary"
              size="sm"
              external
              aria-label={`${project.title}: ${project.liveLabel ?? "Live demo"}`}
            >
              <ExternalLink className="h-4 w-4" strokeWidth={1.5} />
              Live
            </LinkButton>
          ) : project.githubURL ? (
            <LinkButton
              href={project.githubURL}
              variant="secondary"
              size="sm"
              external
              aria-label={`${project.title}: source code on GitHub`}
            >
              <GitHubIcon />
              Source
            </LinkButton>
          ) : null}
        </div>
      </div>
    </article>
  );
}
