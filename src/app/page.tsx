import { Header } from "@/components/layout/Header";
import { HeroSection } from "@/components/sections/HeroSection";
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

      {/* Other sections will be added below */}
      <section id="allWorkSection" className="min-h-screen max-w-7xl mx-auto px-4">
        {/* Projects section coming soon */}
      </section>
      
      <section id="aboutMe" className="min-h-screen max-w-7xl mx-auto px-4">
        {/* About section coming soon */}
      </section>
    </>
  );
}
