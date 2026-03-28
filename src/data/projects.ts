import { Project } from "@/types";
import ThreatscanImg from "@/images/Threatscan.webp";
import JSPropertyImg from "@/images/JSProperty.jpeg";
import SecureVaultImg from "@/images/SecureVault.png";
import OmnichannelImg from "@/images/Omnichannel.png";

export const projects: Project[] = [
    {
        id: "1",
        title: "ThreatScan",
        slug: "threatscan",
        category: "Security",
        description: "Advanced vulnerability scanner designed for containerized environments. Performs real-time static analysis and runtime monitoring to detect 0-day threats.",
        thumbnail: ThreatscanImg,
        tags: ["SECURITY", "GO", "DOCKER"],
        details: {
            problemStatement: "Traditional scanners often rely on cloud-heavy APIs; ThreatScan focuses on local mirroring for faster, private vulnerability mapping.",
            solution: "Engineered a three-tier PostgreSQL schema (cpe_entries, cve_entries, cve_cpe_entries) to perform offline matching against system collectors.",
            architecture: [
                "NVD Data Synchronization Engine",
                "System Collector & Normalization Layer",
                "CPE-to-CVE Matching Algorithm",
                "LLM Integration"
            ],
            techStack: [
                { name: "Python" },
                { name: "PostgreSQL" },
                { name: "Ollama" }
            ]
        },
        paperUrl: "https://edas.info/showPaper.php?m=1571237177",
        isFeatured: false,
        active: true,
        completionDate: "2026-01"
    },
    {
        id: "2",
        title: "JSProperty",
        slug: "jsproperty",
        category: "Website",
        description: "Automated property management system leveraging Ethereum smart contracts for transparent leasing, automated payments, and maintenance request tracking.",
        thumbnail: JSPropertyImg,
        tags: ["WEB3", "NODEJS", "REACT"],
        details: {
            problemStatement: "Fragmented property listings often suffer from slow search performance and inconsistent data structures across different real estate types.",
            solution: "Developed a unified marketplace with optimized database indexing for lightning-fast filtering and a custom UI tailored for high-conversion property browsing.",
            architecture: [
                "Dynamic Search & Filtering Engine",
                "Property Management Dashboard",
                "Image Optimization Pipeline (via Next/Image)",
                "Responsive UI with custom UI customization patterns"
            ],
            techStack: [
                { name: "Next.js" },
                { name: "TypeScript" },
                { name: "Tailwind CSS" },
                { name: "PostgreSQL" }
            ]
        },
        githubUrl: "https://github.com/grivags/jsproperty",
        isFeatured: true,
        active: true,
        liveDemo: "https://jsproperty.com",
        completionDate: "2026-01"
    },
    {
        id: "3",
        title: "SecureVault",
        slug: "securevault",
        category: "Cloud",
        description: "Cloud-native encryption service utilizing zero-knowledge architecture. Protects enterprise data across multi-cloud environments with hardware security modules.",
        thumbnail: SecureVaultImg,
        tags: ["CLOUD", "CRYPTOGRAPHY", "AWS"],
        details: {
            problemStatement: "Securing data across multi-cloud environments is complex and often relies on centralized key management, creating a single point of failure.",
            solution: "Implemented a zero-knowledge architecture using decentralized HSMs for key management, ensuring data is encrypted at rest and in transit.",
            architecture: [
                "Decentralized HSM Key Management",
                "Multi-Cloud Data Synchronization",
                "Zero-Knowledge Encryption Engine",
                "Real-time Security Monitoring"
            ],
            techStack: [
                { name: "AWS" },
                { name: "Rust" },
                { name: "Terraform" },
                { name: "Docker" }
            ]
        },
        isFeatured: false,
        active: false,
        completionDate: "2026-01"
    },
    {
        id: "4",
        title: "Omnichannel",
        slug: "omnichannel",
        category: "AI",
        description: "Full-stack omnichannel customer service platform powered by LLM integration and RAG methodology. Unifies communication across channels with intelligent AI-driven responses and context-aware support.",
        thumbnail: OmnichannelImg,
        tags: ["AI", "LLM", "RAG", "FULLSTACK"],
        details: {
            problemStatement: "Customer service teams struggle with fragmented communication channels and inconsistent response quality. Agents lack real-time access to relevant knowledge, leading to slow resolution times and poor customer experience.",
            solution: "Built an end-to-end omnichannel platform with LLM-powered response generation using prompt engineering techniques and Retrieval-Augmented Generation (RAG) to ground responses in company knowledge bases, ensuring accurate and context-aware customer interactions.",
            architecture: [
                "Omnichannel Message Router & Aggregator",
                "LLM Integration with Prompt Engineering Pipeline",
                "RAG-based Knowledge Retrieval Engine",
                "Real-time Agent Assist Dashboard",
                "Backend API & Database Layer"
            ],
            techStack: [
                { name: "React" },
                { name: "Node.js" },
                { name: "Python" },
                { name: "LangChain" },
                { name: "PostgreSQL" },
                { name: "Redis" }
            ]
        },
        isFeatured: true,
        active: true,
        completionDate: "2026-03"
    }
]
