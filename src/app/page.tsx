// src/app/page.tsx

import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import FeaturedProjects from "@/components/FeaturedProjects";
import TechnicalArsenal from "@/components/TechnicalArsenal";
import ContactCTA from "@/components/ContactCTA";
import FadeIn from "@/components/ui/FadeIn";

export default function Home() {
  return (
    <>
      <HeroSection />
      <FadeIn>
        <FeaturedProjects />
      </FadeIn>
      
      <FadeIn>
        <TechnicalArsenal />
      </FadeIn>
      
      <FadeIn>
        <AboutSection />
      </FadeIn>
      
      <FadeIn>
        <ContactCTA />
      </FadeIn>
    </>
  )
}