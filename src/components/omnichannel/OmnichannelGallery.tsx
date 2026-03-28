// src/components/omnichannel/OmnichannelGallery.tsx

import ProjectGallery from "../projects/ProjectGallery";
import OmnichannelDashboardImg from "@/images/Omnichannel_Dashboard.png";
import OmnichannelRAGImg from "@/images/Omnichannel_RAG.png";

export default function OmnichannelGallery() {
    const images = [
        {
            src: OmnichannelDashboardImg,
            alt: "Agent Dashboard — Real-time conversation view with AI-powered response suggestions"
        },
        {
            src: OmnichannelRAGImg,
            alt: "RAG Pipeline — Knowledge base retrieval and vector embedding visualization"
        }
    ];

    return (
        <ProjectGallery
            title="Platform Screenshots"
            images={images}
        />
    );
}
