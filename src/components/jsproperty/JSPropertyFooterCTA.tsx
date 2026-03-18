// src/components/jsproperty/JSPropertyFooterCTA.tsx

import { Github, Globe } from "lucide-react";
import ProjectFooterCTA from "../projects/ProjectFooterCTA";

export default function JSPropertyFooterCTA() {
    const buttons = [
        {
            label: "View on GitHub",
            icon: Github,
            href: "https://github.com/grivags/jsproperty",
            variant: "secondary" as const
        },
        {
            label: "Visit Website",
            icon: Globe,
            href: "https://jsproperty.com",
            variant: "primary" as const
        }
    ];

    return (
        <ProjectFooterCTA
            title="Explore the Platform"
            description="Check out the live property marketplace or explore the source code to see the modern tech stack in action."
            buttons={buttons}
        />
    );
}
