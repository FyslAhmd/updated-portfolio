import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { AboutMeSection } from "@/components/sections/AboutMeSection";
import { ExperienceSection } from "@/components/sections/ExperienceSection";
import { SkillsSection } from "@/components/sections/SkillsSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { PhysicsCanvas } from "@/components/canvas/PhysicsCanvas";
import { ScrollToProjects } from "@/components/ui-custom/ScrollToProjects";

export default function Home() {
  return (
    <div suppressHydrationWarning>
      {/* Header and Hero Section */}
      <section className="flex flex-col justify-between h-screen max-w-7xl mx-auto lg:pb-12">
        <Header />

        <PhysicsCanvas />

        <HeroSection />

        <ScrollToProjects />
      </section>

      {/* Projects Section */}
      <ProjectsSection />

      {/* Experience Section */}
      <ExperienceSection />

      {/* About Me Section */}
      <AboutMeSection />

      {/* Skills Section */}
      <SkillsSection />

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
}
