import type { StaticImageData } from "next/image";
import cypressImg from "@/public/asset/projects/cypress.webp";
import kriyakarakImg from "@/public/asset/projects/kriyakarak.webp";
import mapageEcImg from "@/public/asset/projects/mapage-ec.webp";
import mapageUserImg from "@/public/asset/projects/mapage-user.webp";
import mapageSpaceImg from "@/public/asset/projects/mapage-space.webp";
import iictImg from "@/public/asset/projects/iict.webp";

export type ProjectCategory = "fullstack" | "backend" | "commerce";

export interface ProjectHighlight {
  readonly value: string;
  readonly label: string;
}

export interface Project {
  readonly id: string;
  readonly title: string;
  readonly categories: readonly ProjectCategory[];
  readonly featured?: boolean;
  readonly status: string;
  readonly isLive: boolean;
  readonly shortDesc: string;
  readonly longDesc: string;
  readonly techStack: readonly string[];
  readonly image: StaticImageData;
  readonly projectURL?: string;
  readonly liveLabel?: string;
  readonly githubURL?: string;
  readonly features: readonly string[];
  readonly highlights?: readonly ProjectHighlight[];
}

export interface ProjectFilterOption {
  readonly id: "all" | ProjectCategory;
  readonly label: string;
}

export const PROJECT_FILTERS: readonly ProjectFilterOption[] = [
  { id: "all", label: "All" },
  { id: "fullstack", label: "Full-stack" },
  { id: "backend", label: "Backend & AWS" },
  { id: "commerce", label: "Commerce & ops" },
] as const;

export const PROJECTS: readonly Project[] = [
  {
    id: "cypress",
    title: "Cypress",
    categories: ["fullstack"],
    featured: true,
    status: "Private · BizMotion",
    isLive: false,
    shortDesc:
      "A business management platform for fleet valuation and resale. Rails API behind a responsive Next.js frontend, with dashboards for market value against principal.",
    longDesc:
      "A comprehensive business management platform designed for efficiency and scalability. It features a robust backend built with Ruby on Rails and a modern, responsive frontend using Next.js and Tailwind CSS.",
    techStack: [
      "Ruby on Rails",
      "Next.js",
      "Tailwind CSS",
      "RSpec",
      "PostgreSQL",
    ],
    image: cypressImg,
    features: [
      "User authentication and role-based access control",
      "Real-time data visualization and reporting",
      "Integrated payment processing system",
      "Comprehensive API for mobile and third-party integrations",
    ],
    highlights: [
      { value: "Rails + Next.js", label: "full-stack web app" },
      { value: "PostgreSQL", label: "query-tuned REST API" },
      { value: "RSpec", label: "automated test suite" },
    ],
  },
  {
    id: "kriyakarak",
    title: "Kriyakarak",
    categories: ["fullstack", "commerce"],
    status: "Live",
    isLive: true,
    shortDesc:
      "A service booking marketplace with vendor management, automated email and SMS notifications and SSLCommerz payments.",
    longDesc:
      "A specialized platform for managing traditional services and logistics. Built with the MERN stack, it leverages AWS for reliable hosting and SSLCommerce for secure transactions.",
    techStack: [
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS",
      "SSLCommerce",
    ],
    image: kriyakarakImg,
    projectURL: "https://kriyakarak.com/",
    liveLabel: "Visit kriyakarak.com",
    features: [
      "Dynamic service booking engine",
      "Integrated vendor management dashboard",
      "Automated notification system (Email/SMS)",
      "Secure multi-gateway payment integration",
    ],
  },
  {
    id: "mapage-ec",
    title: "Mapage EC",
    categories: ["backend", "commerce"],
    status: "Client work · ShellBeeHaken",
    isLive: true,
    shortDesc:
      "A server-rendered e-commerce storefront with product search, filtering, checkout and an admin panel for inventory and orders.",
    longDesc:
      "An e-commerce solution providing a seamless shopping experience. It focuses on performance and user engagement with a modern tech stack.",
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS Lambda",
      "S3",
    ],
    image: mapageEcImg,
    projectURL: "https://shellbeehaken.com/portfolio/1",
    liveLabel: "View on ShellBeeHaken",
    features: [
      "Highly optimized product search and filtering",
      "Responsive shopping cart and checkout flow",
      "Admin panel for inventory and order management",
      "SEO-friendly server-side rendering with Next.js",
    ],
  },
  {
    id: "mapage-user",
    title: "Mapage User",
    categories: ["fullstack", "commerce"],
    status: "Client work · ShellBeeHaken",
    isLive: true,
    shortDesc:
      "A portal for clients and stylists to manage profiles, book services and track orders.",
    longDesc:
      "A user-centric portal for the Mapage ecosystem, allowing users to manage their profiles, orders, booking and preferences.",
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "AWS Lambda",
      "S3",
      "MongoDB",
    ],
    image: mapageUserImg,
    projectURL: "https://shellbeehaken.com/portfolio/2",
    liveLabel: "View on ShellBeeHaken",
    features: [
      "User and Stylist profile management",
      "Service booking and order tracking",
      "SEO-friendly server-side rendering with Next.js",
    ],
  },
  {
    id: "mapage-space",
    title: "Mapage Space Management",
    categories: ["backend", "commerce"],
    status: "Client work · ShellBeeHaken",
    isLive: true,
    shortDesc:
      "An operations tool for salon spaces covering reservations, stylists and wallets.",
    longDesc:
      "A sophisticated tool for managing physical and digital spaces within the Mapage network.",
    techStack: [
      "Next.js",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
      "AWS Lambda",
      "S3",
    ],
    image: mapageSpaceImg,
    projectURL: "https://shellbeehaken.com/portfolio/4",
    liveLabel: "View on ShellBeeHaken",
    features: [],
  },
  {
    id: "iict-website",
    title: "IICT Website",
    categories: ["fullstack"],
    status: "Source on GitHub",
    isLive: false,
    shortDesc:
      "The official site of the Institute of Information and Communication Technology at SUST, with news, notices and a media gallery.",
    longDesc:
      "The official website for the Institute of Information and Communication Technology (IICT) at SUST. It features dynamic content management and a modern UI.",
    techStack: ["Next.js", "Tailwind CSS", "Node.js", "Cloudinary", "MongoDB"],
    image: iictImg,
    githubURL: "https://github.com/Fahimefto/iict-sust-backend",
    features: [
      "Dynamic news and event announcement system",
      "Faculty and student directory with search",
      "Resource management for academic materials",
      "Media gallery integrated with Cloudinary",
    ],
  },
] as const;

export function getProjectById(id: string): Project | undefined {
  return PROJECTS.find((project) => project.id === id);
}

export function getNextProject(id: string): Project {
  const idx = PROJECTS.findIndex((project) => project.id === id);
  return PROJECTS[(idx + 1) % PROJECTS.length];
}
