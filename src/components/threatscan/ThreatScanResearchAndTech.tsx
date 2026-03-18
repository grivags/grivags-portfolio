import { GraduationCap, ShieldCheck, Box, Database, FileCode2 } from "lucide-react";
import ProjectResearchAndTech from "../projects/ProjectResearchAndTech";

export default function ThreatScanResearchAndTech() {
    const techStack = [
        { icon: FileCode2, label: "Python" },
        { icon: ShieldCheck, label: "Security Tooling" },
        { icon: GraduationCap, label: "Academic Research" },
        { icon: Box, label: "Docker & K8s" },
        { icon: Database, label: "Data Analysis" }
    ];

    return (
        <ProjectResearchAndTech
            leftTitle="Research & Thesis"
            leftQuote="This work represents a paradigm shift in how we approach automated vulnerability scanning for cloud-native applications."
            leftQuoteIcon={GraduationCap}
            leftBadgeTitle="Accepted at ICCSP 2026"
            leftBadgeSubtitle="International Conference on Cyber Security & Privacy"
            leftDescription="The research focused on the reduction of false positives in automated static analysis tools when applied to complex event-driven microservices. The resulting thesis was peer-reviewed and awarded &quot;Best Innovative Research&quot; in the security track."
            techStack={techStack}
        />
    );
}
