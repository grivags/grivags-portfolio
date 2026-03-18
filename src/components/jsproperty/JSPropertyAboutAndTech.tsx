// src/components/jsproperty/JSPropertyAboutAndTech.tsx

import { FileCode2, ShieldCheck, Layout, Database } from "lucide-react";
import ProjectResearchAndTech from "../projects/ProjectResearchAndTech";

export default function JSPropertyAboutAndTech() {
    const techStack = [
        { icon: FileCode2, label: "Next.js" },
        { icon: Layout, label: "TypeScript" },
        { icon: ShieldCheck, label: "Tailwind CSS" },
        { icon: Database, label: "PostgreSQL" }
    ];

    return (
        <ProjectResearchAndTech
            leftTitle="About the Project"
            leftDescription="Fragmented property listings often suffer from slow search performance and inconsistent data structures across different real estate types. JSProperty addresses this with a unified marketplace, optimized database indexing for lightning-fast filtering, and a custom UI tailored for high-conversion property browsing."
            techStack={techStack}
        />
    );
}
