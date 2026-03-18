import { Github, BookOpen } from "lucide-react";
import ProjectFooterCTA from "../projects/ProjectFooterCTA";

export default function ThreatScanFooterCTA() {
    const buttons = [
        {
            label: "View on GitHub",
            icon: Github,
            href: "https://github.com/grivags/ThreatScan",
            variant: "secondary" as const
        },
        {
            label: "Read Thesis",
            icon: BookOpen,
            href: "https://edas.info/showPaper.php?m=1571237177",
            variant: "primary" as const
        }
    ];

    return (
        <ProjectFooterCTA
            title="Code & Demo"
            description="Explore the source code or read the full academic publication."
            buttons={buttons}
        />
    );
}
