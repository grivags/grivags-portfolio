"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Project } from "@/types";
import Tag from "@/components/ui/Tag";
import Button from "@/components/ui/Button";

import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";

const categories = ["All Projects", "Website", "Security", "AI"];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    const activeProjects = projects.filter(p => p.active);

    const filteredProjects = activeCategory === "All Projects"
        ? activeProjects
        : activeProjects.filter(p => 
            p.category === activeCategory || 
            p.tags.some(tag => tag.toLowerCase() === activeCategory.toLowerCase())
        );

    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6 lg:px-12 bg-[#0a0f18] text-foreground">
            <div className="max-w-7xl mx-auto px-6">
                <Breadcrumb 
                    category="Projects"
                />
                {/* Header */}
                <FadeIn>
                    <header className="mt-8 mb-10">
                        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">Projects</h1>
                        <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
                            A collection of technical projects, open-source contributions, and high-performance security solutions I&apos;ve built over the years.
                        </p>
                    </header>
                </FadeIn>

                {/* Filters */}
                <FadeIn delay={0.1}>
                    <div className="flex flex-wrap gap-3 mb-10">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                    activeCategory === category
                                        ? "bg-[#3b82f6] text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                                        : "bg-[#151d2e] text-zinc-400 border border-white/[0.05] hover:bg-[#1e2a3f] hover:text-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Grid — key forces full re-render on category switch */}
                <div key={activeCategory} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <FadeIn key={project.id} delay={0.15 + (index * 0.08)} className="h-full">
                            <ProjectGalleryCard project={project} />
                        </FadeIn>
                    ))}
                </div>
            </div>
        </div>
    );
}

function ProjectGalleryCard({ project }: { project: Project }) {
    return (
        <div className="group bg-[#141b29] border border-white/[0.05] rounded-2xl overflow-hidden flex flex-col h-[520px] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            {/* Thumbnail */}
            <div className="relative bg-[#0b101a] aspect-video overflow-hidden shrink-0">
                <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent opacity-40" />
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-1 min-h-0">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4 shrink-0">
                    {project.tags.map((tag) => (
                        <Tag key={tag} label={tag}/>
                    ))}
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#4F86F7] transition-colors shrink-0">
                    {project.title}
                </h3>

                {/* Description - overflow-hidden prevents flex blowout */}
                <div className="flex-1 min-h-0 overflow-hidden mb-6">
                    <p
                        className="text-zinc-400 text-[15px] leading-relaxed overflow-hidden"
                        style={{
                            display: "-webkit-box",
                            WebkitLineClamp: 4,
                            WebkitBoxOrient: "vertical",
                        }}
                    >
                        {project.description}
                    </p>
                </div>

                {/* View Case Study Button - Anchored to the bottom */}
                <div className="mt-auto shrink-0">
                    <Button href={`/projects/${project.slug}`} variant="secondary" className="w-full group/btn">
                        View Case Study
                        <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                    </Button>
                </div>
            </div>
        </div>
    );
}