// src/app/page.tsx

import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import TechnicalArsenal from "@/components/home/TechnicalArsenal";
import ContactCTA from "@/components/home/ContactCTA";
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