import { PROFILE, SITE_URL } from "@/lib/data/profile";
import type { Project } from "@/lib/data/projects";

function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeStructuredData() {
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.fullName,
        alternateName: PROFILE.shortName,
        url: SITE_URL,
        email: `mailto:${PROFILE.email}`,
        jobTitle: PROFILE.role,
        image: `${SITE_URL}/og-image.png`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Dhaka",
          addressCountry: "BD",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: PROFILE.companies.sust.name,
          sameAs: PROFILE.companies.sust.url,
        },
        worksFor: [
          { "@type": "Organization", name: PROFILE.companies.sazim.name },
          {
            "@type": "Organization",
            name: PROFILE.companies.bizmotion.name,
            sameAs: PROFILE.companies.bizmotion.url,
          },
        ],
        sameAs: [PROFILE.social.github, PROFILE.social.linkedin],
        knowsAbout: [
          "Full-Stack Development",
          "Backend Engineering",
          "Next.js",
          "Ruby on Rails",
          "FastAPI",
          "NestJS",
          "TypeScript",
          "PostgreSQL",
          "pgvector",
          "Redis",
          "AWS Lambda",
          "Distributed Systems",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: PROFILE.fullName,
        description:
          "Engineering portfolio of Farhan Mahtab Mahi, full-stack and backend software engineer.",
        publisher: { "@id": `${SITE_URL}/#person` },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profile`,
        url: SITE_URL,
        name: `${PROFILE.fullName} | ${PROFILE.role}`,
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return <JsonLd data={graph} />;
}

export function ProjectStructuredData({ project }: { project: Project }) {
  const projectUrl = `${SITE_URL}/projects/${project.id}`;
  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        name: project.title,
        description: project.longDesc,
        url: project.projectURL ?? project.githubURL ?? projectUrl,
        applicationCategory: "WebApplication",
        operatingSystem: "Web",
        author: {
          "@type": "Person",
          name: PROFILE.fullName,
          url: SITE_URL,
        },
        keywords: project.techStack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/#projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: projectUrl,
          },
        ],
      },
    ],
  };

  return <JsonLd data={graph} />;
}
