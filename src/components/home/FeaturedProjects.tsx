import Link from "next/link";
import { projects } from "@/data/projects";
import ProjectCard from "@/components/ui/ProjectCard";
import { ExternalLink } from "lucide-react";

export default function FeaturedProjects() {
    return (
        <section id="work" className="relative pb-40 overflow-hidden bg-background">
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
                    <div>
                        <h3 className="text-3xl md:text-3xl font-bold tracking-tight text-foreground mb-2">Selected Projects</h3>
                        <p className="text-base text-foreground/70">A showcase of engineering and security research.</p>
                    </div>
                    <Link 
                        href="/projects" 
                        className="group inline-flex items-center gap-2 text-[#4F86F7] hover:text-blue-400 transition-colors font-medium text-sm md:pb-1"
                    >
                        View all projects
                        <ExternalLink size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                </div>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6 w-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {projects.filter((project) => project.isFeatured && project.active).map((project) => (
                        <ProjectCard key={project.id} project={project} />
                    ))}
                </div>
            </div>
        </section>
    )
}