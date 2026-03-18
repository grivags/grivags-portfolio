// src/components/FeaturedProjects.tsx

import { projects } from "@/data/projects";
import ProjectCard from "./ui/ProjectCard";

export default function FeaturedProjects() {
    return (
        <section id="work" className="relative pb-40 overflow-hidden bg-background">
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <h3 className="text-3xl md:text-3xl font-bold tracking-tight text-foreground mb-2">Selected Projects</h3>
                <p className="text-base text-foreground/70 mb-12">Here are some of my featured projects:</p>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}