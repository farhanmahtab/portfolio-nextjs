import type { Metadata } from "next";
import { PROFILE, SITE_URL } from "@/lib/data/profile";
import type { Project } from "@/lib/data/projects";

const SITE_TITLE = `${PROFILE.fullName} | Full-Stack & Backend Software Engineer`;
const SITE_DESCRIPTION =
  "Software engineer in Dhaka building Next.js, Ruby on Rails and FastAPI applications backed by PostgreSQL, pgvector, Redis and AWS Lambda.";

export const DEFAULT_METADATA: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: SITE_TITLE,
    template: `%s | ${PROFILE.shortName}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    PROFILE.fullName,
    PROFILE.shortName,
    "Software Engineer",
    "Full-Stack Developer",
    "Backend Engineer",
    "Next.js",
    "Ruby on Rails",
    "FastAPI",
    "NestJS",
    "TypeScript",
    "PostgreSQL",
    "pgvector",
    "Redis",
    "AWS Lambda",
    "Dhaka",
  ],
  authors: [{ name: PROFILE.fullName, url: SITE_URL }],
  creator: PROFILE.fullName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: PROFILE.fullName,
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${PROFILE.fullName} — ${PROFILE.role}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

export function buildProjectMetadata(project: Project): Metadata {
  const url = `${SITE_URL}/projects/${project.id}`;
  const description = project.shortDesc;

  return {
    title: project.title,
    description,
    alternates: {
      canonical: `/projects/${project.id}`,
    },
    openGraph: {
      type: "article",
      url,
      title: `${project.title} | ${PROFILE.shortName}`,
      description,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${project.title} — case study by ${PROFILE.fullName}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | ${PROFILE.shortName}`,
      description,
      images: ["/og-image.png"],
    },
  };
}
