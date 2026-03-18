// src/types/projects.ts

import { Project } from "@/types";
import ThreatscanImg from "@/images/Threatscan.webp";
import JSPropertyImg from "@/images/JSProperty.jpeg";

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
        isFeatured: true,
        completionDate: "2026-01"
    },
    {
        id: "2",
        title: "JSProperty",
        slug: "jsproperty",
        category: "Web3",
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
        liveDemo: "https://jsproperty.com",
        completionDate: "2026-01"
    }
]
