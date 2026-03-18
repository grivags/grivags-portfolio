// src/components/jsproperty/JSPropertyFeatures.tsx

import { Search, LayoutDashboard, Image as ImageIcon } from "lucide-react";
import ProjectFeatures from "../projects/ProjectFeatures";

export default function JSPropertyFeatures() {
    const features = [
        {
            icon: Search,
            title: "Dynamic Search",
            description: "Advanced search and filtering engine with optimized database indexing for lightning-fast property discovery based on location, price, and type."
        },
        {
            icon: LayoutDashboard,
            title: "Management Dashboard",
            description: "Powerful dashboard for property owners to manage listings, track engagement, and handle inquiries through a unified interface."
        },
        {
            icon: ImageIcon,
            title: "Image Optimization",
            description: "Sophisticated image processing pipeline using Next.js Image component for optimal performance and high-quality visual representation."
        }
    ];

    return <ProjectFeatures features={features} />;
}
