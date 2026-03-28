// src/components/omnichannel/OmnichannelArchitecture.tsx

import ProjectArchitecture from "../projects/ProjectArchitecture";
import OmnichannelArchImg from "@/images/Omnichannel_Arch.png";

export default function OmnichannelArchitecture() {
    const techTags = [
        { label: "Message Router", dotColor: "#3b82f6" },
        { label: "LLM Engine", dotColor: "#8b5cf6" },
        { label: "RAG Pipeline", dotColor: "#10b981" },
        { label: "Vector DB", dotColor: "#f59e0b" },
        { label: "REST API", dotColor: "#ef4444" },
        { label: "WebSocket", dotColor: "#06b6d4" }
    ];

    return (
        <ProjectArchitecture
            title="System Architecture"
            description="The platform follows an event-driven microservices architecture. Inbound messages from all channels are normalized by the Message Router, processed through the LLM Engine with RAG-enhanced context retrieval, and delivered to agents via real-time WebSocket connections."
            techTags={techTags}
            image={OmnichannelArchImg}
        />
    );
}
