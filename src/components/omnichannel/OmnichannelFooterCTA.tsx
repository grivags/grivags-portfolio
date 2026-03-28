// src/components/omnichannel/OmnichannelFooterCTA.tsx

import { ArrowLeft, Mail } from "lucide-react";
import ProjectFooterCTA from "../projects/ProjectFooterCTA";

export default function OmnichannelFooterCTA() {
    const buttons = [
        {
            label: "Back to Projects",
            icon: ArrowLeft,
            href: "/projects",
            variant: "secondary" as const
        },
        {
            label: "Get in Touch",
            icon: Mail,
            href: "mailto:contact@grivags.com",
            variant: "primary" as const
        }
    ];

    return (
        <ProjectFooterCTA
            title="Interested in this project?"
            description="This project showcases full-stack development with AI/LLM integration. Reach out for collaboration opportunities."
            buttons={buttons}
        />
    );
}
