import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsSection } from "@/components/sections/ProjectsSection";
import { PhysicsCanvas } from "@/components/canvas/PhysicsCanvas";
import { ScrollToProjects } from "@/components/ui-custom/ScrollToProjects";

export default function Home() {
  return (
    <>
      {/* Header and Hero Section */}
      <section className="flex flex-col justify-between h-screen max-w-7xl mx-auto">
        <Header />
        
        <PhysicsCanvas />
        
        <HeroSection />
        
        <ScrollToProjects />
      </section>

      {/* Projects Section */}
      <ProjectsSection />
      
      {/* Other sections will be added below */}
      <section id="aboutMe" className="min-h-screen max-w-7xl mx-auto px-4">
        {/* About section coming soon */}
      </section>
    </>
  );
}
