import { Target, Network, LineChart } from "lucide-react";
import ProjectFeatures from "../projects/ProjectFeatures";

export default function ThreatScanFeatures() {
    const features = [
        {
            icon: Target,
            title: "Zero-Day Detection",
            description: "Custom algorithmic heuristics designed to identify previously unknown vulnerabilities by analyzing traffic anomalies and memory corruption patterns."
        },
        {
            icon: Network,
            title: "Microservices Security",
            description: "Specialized logic for securing distributed architectures, tracing requests across service boundaries to find latent orchestration flaws."
        },
        {
            icon: LineChart,
            title: "Automated Reporting",
            description: "Comprehensive security auditing reports generated in multiple formats with CVSS scoring and remediation prioritized by business impact."
        }
    ];

    return <ProjectFeatures features={features} />;
}
