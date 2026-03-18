// src/app/projects/threatscan/page.tsx

import ThreatScanHero from "@/components/threatscan/ThreatScanHero";
import ThreatScanFeatures from "@/components/threatscan/ThreatScanFeatures";
import ThreatScanResearchAndTech from "@/components/threatscan/ThreatScanResearchAndTech";
import ThreatScanFooterCTA from "@/components/threatscan/ThreatScanFooterCTA";
import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";

export default function ThreatScanPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6 lg:px-12 bg-[#0a0f18] text-foreground">
            <div className="max-w-4xl mx-auto w-full">
                
                {/* Breadcrumb Navigation */}
                <Breadcrumb 
                    category="Projects"
                    title="ThreatScan"
                />
                
                {/* ThreatScan Content with Smooth Fades */}
                <FadeIn delay={0.1}>
                    <ThreatScanHero />
                </FadeIn>
                
                <FadeIn delay={0.2}>
                    <ThreatScanFeatures />
                </FadeIn>
                
                <FadeIn delay={0.3}>
                    <ThreatScanResearchAndTech />
                </FadeIn>
                
                <FadeIn delay={0.4}>
                    <ThreatScanFooterCTA />
                </FadeIn>
                
            </div>
        </div>
    );
}
