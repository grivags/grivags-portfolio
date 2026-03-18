// src/components/jsproperty/JSPropertyHero.tsx

import ProjectHero from "../projects/ProjectHero";
import JSPropertyImg from "@/images/JSProperty.jpeg";

export default function JSPropertyHero() {
    return (
        <ProjectHero
            title="JSProperty"
            description="A robust real estate marketplace platform designed for high-performance property discovery and listing management."
            image={JSPropertyImg}
            category="Full Stack Project"
            link1="https://github.com/grivags/jsproperty"
            action1="View Source"
            icon1="github"
            link2="https://jsproperty.com"
            action2="Live Demo"
            icon2="globe"
        />
    );
}
