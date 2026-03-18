"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { projects } from "@/data/projects";
import { Project } from "@/types";

import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";

const categories = ["All Projects", "Security", "Web3", "Cloud", "Cryptography"];

export default function ProjectsPage() {
    const [activeCategory, setActiveCategory] = useState("All Projects");

    const filteredProjects = activeCategory === "All Projects"
        ? projects
        : projects.filter(p => 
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
                    <header className="mb-14 mt-6">
                        <h1 className="text-5xl lg:text-6xl font-bold text-white mb-6 tracking-tight">Portfolio</h1>
                        <p className="text-lg text-zinc-400 max-w-2xl leading-relaxed">
                            A collection of technical projects, open-source contributions, and high-performance security solutions I&apos;ve built over the years.
                        </p>
                    </header>
                </FadeIn>

                {/* Filters */}
                <FadeIn delay={0.1}>
                    <div className="flex flex-wrap gap-3 mb-16">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveCategory(category)}
                                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                                    activeCategory === category
                                        ? "bg-[#3b82f6] text-white shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                                        : "bg-[#1a2332] text-zinc-400 hover:bg-[#232f45] hover:text-white"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </FadeIn>

                {/* Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredProjects.map((project, index) => (
                        <FadeIn key={project.id} delay={0.2 + (index * 0.1)}>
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
        <div className="group bg-[#141b29] rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_20px_40px_rgba(0,0,0,0.5)]">
            {/* Thumbnail */}
            <div className="relative bg-[#0b101a] aspect-video overflow-hidden">
                <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent opacity-40" />
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col flex-1">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-[#4F86F7]/10 text-[#4F86F7] border border-[#4F86F7]/20"
                        >
                            #{tag}
                        </span>
                    ))}
                </div>

                {/* Project Title */}
                <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#4F86F7] transition-colors">
                    {project.title}
                </h3>

                {/* Description */}
                <p className="text-zinc-400 text-[15px] leading-relaxed mb-8 flex-1">
                    {project.description}
                </p>

                {/* View Case Study Button */}
                <Link
                    href={`/projects/${project.slug}`}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 rounded-xl bg-white/5 text-white text-sm font-bold border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group/btn"
                >
                    View Case Study
                    <ArrowRight size={16} className="transition-transform group-hover/btn:translate-x-1" />
                </Link>
            </div>
        </div>
    );
}
