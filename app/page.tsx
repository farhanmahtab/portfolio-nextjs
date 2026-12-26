import { AboutSection } from "@/components/sections/AboutSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { HomeStructuredData } from "@/components/seo/StructuredData";

export default function HomePage() {
  return (
    <>
      <HomeStructuredData />
      <HeroSection />
      <ProjectsSection />
      <ExperienceSection />
      <AboutSection />
      <SkillsSection />
      <ContactSection />
    </>
  );
}
