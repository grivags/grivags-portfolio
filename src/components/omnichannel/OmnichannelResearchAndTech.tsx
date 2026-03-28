// src/components/omnichannel/OmnichannelResearchAndTech.tsx

import { Brain, Code2, Database, Server, Cpu, Workflow } from "lucide-react";
import ProjectResearchAndTech from "../projects/ProjectResearchAndTech";

export default function OmnichannelResearchAndTech() {
    const techStack = [
        { icon: Code2, label: "React" },
        { icon: Server, label: "Node.js" },
        { icon: Cpu, label: "Python" },
        { icon: Brain, label: "LangChain" },
        { icon: Database, label: "PostgreSQL" },
        { icon: Workflow, label: "Redis" }
    ];

    return (
        <ProjectResearchAndTech
            leftTitle="Development Approach"
            leftQuote="By combining prompt engineering with RAG, we achieved a 40% reduction in average response time while maintaining 95%+ accuracy in customer-facing interactions."
            leftQuoteIcon={Brain}
            leftBadgeTitle="Full-Stack AI Integration"
            leftBadgeSubtitle="Front End · Back End · LLM · RAG"
            leftDescription="The project involved building the complete front-end agent dashboard in React, designing the back-end API layer with Node.js, and integrating LLM capabilities through carefully crafted prompt engineering pipelines. The RAG methodology ensures that AI-generated responses are grounded in the company's actual knowledge base — documents, FAQs, and historical tickets are chunked, embedded, and stored in a vector database for semantic retrieval at inference time."
            techStack={techStack}
        />
    );
}
