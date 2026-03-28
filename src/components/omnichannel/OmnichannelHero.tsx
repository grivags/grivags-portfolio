// src/components/omnichannel/OmnichannelHero.tsx

import ProjectHero from "../projects/ProjectHero";
import OmnichannelImg from "@/images/Omnichannel.png";

export default function OmnichannelHero() {
    return (
        <ProjectHero
            title="Omnichannel"
            description="Full-stack omnichannel customer service platform powered by LLM integration and RAG methodology. Unifies communication across channels with intelligent AI-driven responses."
            image={OmnichannelImg}
            category="AI / Full-Stack"
            link1="#architecture"
            action1="Explore Architecture"
            icon1="globe"
            link2="#tech"
            action2="View Tech Stack"
            icon2="filetext"
        />
    );
}
