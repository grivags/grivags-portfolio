// src/components/omnichannel/OmnichannelFeatures.tsx

import { MessageSquare, Brain, Database } from "lucide-react";
import ProjectFeatures from "../projects/ProjectFeatures";

export default function OmnichannelFeatures() {
    const features = [
        {
            icon: MessageSquare,
            title: "Omnichannel Routing",
            description: "Unified message aggregation across email, live chat, phone, and social media channels — routed intelligently to the right agent with full context preservation."
        },
        {
            icon: Brain,
            title: "LLM-Powered Assist",
            description: "Prompt-engineered LLM integration that generates context-aware response suggestions in real-time, reducing average handle time and improving first-contact resolution."
        },
        {
            icon: Database,
            title: "RAG Knowledge Engine",
            description: "Retrieval-Augmented Generation pipeline that grounds LLM responses in the company's knowledge base, ensuring factual accuracy and reducing hallucination."
        }
    ];

    return <ProjectFeatures features={features} />;
}
