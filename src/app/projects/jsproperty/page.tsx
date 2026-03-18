// src/app/projects/jsproperty/page.tsx

import JSPropertyHero from "@/components/jsproperty/JSPropertyHero";
import JSPropertyFeatures from "@/components/jsproperty/JSPropertyFeatures";
import JSPropertyArchitecture from "@/components/jsproperty/JSPropertyArchitecture";
import JSPropertyGallery from "@/components/jsproperty/JSPropertyGallery";
import JSPropertyFooterCTA from "@/components/jsproperty/JSPropertyFooterCTA";
import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata = {
    title: "JSProperty | Project Details",
    description: "Real estate marketplace platform built with Next.js and PostgreSQL.",
};

export default function JSPropertyPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6 lg:px-12 bg-[#0a0f18] text-foreground">
            <div className="max-w-4xl mx-auto w-full">
                
                {/* Breadcrumb Navigation */}
                <Breadcrumb 
                    category="Projects"
                    title="JSProperty"
                />
                
                {/* JSProperty Content with Smooth Fades */}
                <FadeIn delay={0.1}>
                    <JSPropertyHero />
                </FadeIn>
                
                <FadeIn delay={0.2}>
                    <JSPropertyFeatures />
                </FadeIn>

                <FadeIn delay={0.3}>
                    <JSPropertyArchitecture />
                </FadeIn>

                <FadeIn delay={0.4}>
                    <JSPropertyGallery />
                </FadeIn>
                
                <FadeIn delay={0.5}>
                    <JSPropertyFooterCTA />
                </FadeIn>
                
            </div>
        </div>
    );
}
