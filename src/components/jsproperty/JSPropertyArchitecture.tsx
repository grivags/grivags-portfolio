// src/components/jsproperty/JSPropertyArchitecture.tsx

import ProjectArchitecture from "../projects/ProjectArchitecture";
import ArchImg from "@/images/JSProperty_Arch.png";

export default function JSPropertyArchitecture() {
    const techTags = [
        { label: ".NET Core", dotColor: "#3b82f6" },
        { label: "Next.js", dotColor: "#ffffff" },
        { label: "PostgreSQL", dotColor: "#3b82f6" },
        { label: "Redis", dotColor: "#ef4444" },
        { label: "Mapbox", dotColor: "#3b82f6" }
    ];

    return (
        <ProjectArchitecture
            title="Technical Architecture"
            description="JSProperty is engineered with a modular micro-frontend architecture, focusing on robust data handling and a seamless user experience. The backend leverages asynchronous processing to handle heavy auction traffic while maintaining consistency."
            techTags={techTags}
            image={ArchImg}
        />
    );
}
