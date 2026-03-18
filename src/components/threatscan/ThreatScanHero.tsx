// src/components/threatscan/ThreatScanHero.tsx

import ProjectHero from "../projects/ProjectHero";
import ThreatscanImg from "@/images/Threatscan.webp";

export default function ThreatScanHero() {
    return (
        <ProjectHero
            title="ThreatScan"
            description="Advanced vulnerability scanner presented at ICCSP 2026. Utilizes custom heuristics for identifying zero-day potential in distributed microservices architectures."
            image={ThreatscanImg}
            category="Research Project"
            link1="https://github.com/grivags/ThreatScan"
            action1="View Source"
            icon1="foldergit2"
            link2="https://edas.info/showPaper.php?m=1571237177"
            action2="Read Paper"
            icon2="filetext"
        />
    );
}
