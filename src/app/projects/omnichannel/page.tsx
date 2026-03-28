// src/app/projects/omnichannel/page.tsx

import OmnichannelHero from "@/components/omnichannel/OmnichannelHero";
import OmnichannelFeatures from "@/components/omnichannel/OmnichannelFeatures";
import OmnichannelArchitecture from "@/components/omnichannel/OmnichannelArchitecture";
import OmnichannelResearchAndTech from "@/components/omnichannel/OmnichannelResearchAndTech";
import OmnichannelFooterCTA from "@/components/omnichannel/OmnichannelFooterCTA";
import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";

export const metadata = {
    title: "Omnichannel | Project Details",
    description: "Full-stack omnichannel customer service platform powered by LLM integration and RAG methodology.",
};

export default function OmnichannelPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6 lg:px-12 bg-[#0a0f18] text-foreground">
            <div className="max-w-7xl mx-auto px-6">
                
                {/* Breadcrumb Navigation */}
                <Breadcrumb 
                    category="Projects"
                    title="Omnichannel"
                />
                
                {/* Omnichannel Content with Smooth Fades */}
                <FadeIn delay={0.1}>
                    <OmnichannelHero />
                </FadeIn>
                
                <FadeIn delay={0.2}>
                    <OmnichannelFeatures />
                </FadeIn>

                <FadeIn delay={0.3}>
                    <OmnichannelArchitecture />
                </FadeIn>

                {/* <FadeIn delay={0.4}>
                    <OmnichannelGallery />
                </FadeIn> */}
                
                <FadeIn delay={0.4}>
                    <OmnichannelResearchAndTech />
                </FadeIn>

                <FadeIn delay={0.5}>
                    <OmnichannelFooterCTA />
                </FadeIn>
                
            </div>
        </div>
    );
}
