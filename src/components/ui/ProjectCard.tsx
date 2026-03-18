// src/components/ProjectCard.tsx

import Link from "next/link";
import Image from "next/image";
import { Info, FileText, Github, ExternalLink } from "lucide-react";
import { Project } from "@/types";

interface ProjectCardProps {
    project: Project;
}

export default function ProjectCard({ project }: ProjectCardProps) {
    return (
        <div className="group relative flex flex-col bg-[#131c30]/40 border border-white/[0.05] rounded-2xl overflow-hidden transition-all hover:bg-[#131c30]/60 hover:border-white/[0.1] hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
            {/* Clickable Card Overlay */}
            <Link href={`/projects/${project.slug}`} className="absolute inset-0 z-10" aria-label={`View details for ${project.title}`} />
            {/* Thumbnail Container */}
            <div className="relative aspect-video overflow-hidden">
                <Image
                    src={project.thumbnail}
                    alt={project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B1120] to-transparent opacity-60" />
            </div>

            {/* Content Container */}
            <div className="flex flex-col flex-1 p-10">
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                        <span
                            key={tag}
                            className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-[#4F86F7]/10 text-[#4F86F7] border border-[#4F86F7]/20"
                        >
                            {tag}
                        </span>
                    ))}
                </div>

                {/* Title */}
                <h4 className="text-2xl font-bold text-white mb-3 group-hover:text-[#4F86F7] transition-colors">
                    {project.title}
                </h4>

                {/* Description */}
                <p className="text-zinc-400 text-sm leading-relaxed mb-6 flex-1">
                    {project.description}
                </p>

                {/* Actions */}
                <div className="relative z-20 flex items-center gap-5 mt-auto pt-4 border-t border-white/[0.05]">
                    <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1.5 text-sm font-bold text-[#4F86F7] hover:text-blue-400 transition-colors"
                    >
                        <Info size={20} />
                        Details
                    </Link>

                    {project.paperUrl && (
                        <a
                            href={project.paperUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/70 hover:text-white transition-colors"
                        >
                            <FileText size={20} />
                            Paper
                        </a>
                    )}

                    {project.githubUrl && (
                        <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/70 hover:text-white transition-colors"
                        >
                            <Github size={20} />
                            Source
                        </a>
                    )}

                    {project.liveDemo && (
                        <a
                            href={project.liveDemo}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 text-sm font-bold text-white/70 hover:text-white transition-colors"
                        >
                            <ExternalLink size={20} />
                            Demo
                        </a>
                    )}
                </div>
            </div>
        </div>
    );
}
