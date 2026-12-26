export const SITE_URL = "https://mahi-one.vercel.app" as const;

export interface NavItem {
  readonly href: `/#${string}`;
  readonly id: string;
  readonly label: string;
  readonly index: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { href: "/#projects", id: "projects", label: "Projects", index: "01" },
  { href: "/#experience", id: "experience", label: "Experience", index: "02" },
  { href: "/#about", id: "about", label: "About", index: "03" },
  { href: "/#stack", id: "stack", label: "Skills", index: "04" },
  { href: "/#contact", id: "contact", label: "Contact", index: "05" },
] as const;

export const PROFILE = {
  fullName: "Farhan Mahtab Mahi",
  shortName: "Farhan Mahi",
  mark: "fm",
  role: "Software Engineer",
  location: "Dhaka, Bangladesh",
  email: "farhan.mahi1999@gmail.com",
  resumeUrl: "/Farhan_Mahtab_Mahi_Resume.pdf",
  social: {
    github: "https://github.com/farhanmahtab",
    linkedin: "https://www.linkedin.com/in/farhan-mahtab-mahi-72037320a/",
  },
  companies: {
    sazim: { name: "Sazim Tech Ltd", url: "https://www.sazim.io/" },
    bizmotion: { name: "BizMotion", url: "https://www.biz-motion.com/" },
    shellbeehaken: { name: "ShellBeeHaken", url: "https://shellbeehaken.com/" },
    sust: {
      name: "Shahjalal University of Science and Technology (SUST)",
      url: "https://www.sust.edu/",
    },
  },
  hero: {
    headline: "Backend systems and full-stack products built to stay fast",
    lede: "I'm Farhan Mahtab Mahi. I build Next.js, Ruby on Rails and FastAPI applications backed by PostgreSQL, pgvector, Redis and AWS Lambda.",
  },
  about: {
    paragraphs: [
      "I'm a software engineer who likes the part of a product users never see: the API contract, the query plan, the job that has to finish even when something fails. I work across Next.js, Ruby on Rails, FastAPI and Node.js, and I own features from schema to screen.",
    ],
    facts: [
      {
        label: "Education",
        value: "B.Sc. in Software Engineering",
        detail:
          "Shahjalal University of Science and Technology (SUST), Sylhet · Jan 2024 · GPA 3.73 / 4.00",
      },
      {
        label: "Problem solving",
        value: "500+ problems",
        detail: "Codeforces 350+ · LeetCode 80+ · HackerRank 50+",
        mono: true,
      },
      {
        label: "Based in",
        value: "Dhaka, Bangladesh",
      },
    ],
  },
  contact: {
    headline: "Open to full-stack and backend roles",
    description:
      "I'm available for permanent and freelance work. Email is the fastest way to reach me, and I reply within a couple of days.",
  },
} as const;
