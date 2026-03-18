// src/components/projects/ProjectHero.tsx

import Image, { StaticImageData } from "next/image";
import Link from "next/link";
import { FolderGit2, FileText, Github, Globe, ExternalLink, LucideIcon, Play, BookOpen } from "lucide-react";

interface ProjectHeroProps {
    title: string;
    description: string;
    image: StaticImageData;
    category: string;
    link1: string;
    action1: string;
    icon1: string;
    link2: string;
    action2: string;
    icon2: string;
}

const iconMap: Record<string, LucideIcon> = {
    foldergit2: FolderGit2,
    filetext: FileText,
    github: Github,
    globe: Globe,
    externallink: ExternalLink,
    play: Play,
    bookopen: BookOpen
};

export default function ProjectHero({ title, description, image, category, link1, action1, icon1, link2, action2, icon2 }: ProjectHeroProps) {
    const Icon1 = iconMap[icon1.toLowerCase()] || FolderGit2;
    const Icon2 = iconMap[icon2.toLowerCase()] || FileText;
    return (
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-start lg:items-center mb-24">
            {/* Left Image */}
            <div className="w-full lg:w-[55%] relative rounded-2xl overflow-hidden border border-white/5 shadow-2xl shadow-black/50 bg-[#0d1526]">
                <Image 
                    src={image} 
                    alt={title} 
                    className="object-cover object-left-top w-full h-auto opacity-90"
                    placeholder="blur"
                    priority
                />
            </div>
            
            {/* Right Content */}
            <div className="w-full lg:w-[45%] flex flex-col items-start pt-4 lg:pt-0">
                <span className="px-3 py-1.5 text-xs font-bold tracking-widest uppercase text-[#60A5FA] bg-[#1E3A8A]/30 rounded-full mb-6 border border-[#60A5FA]/20">
                    {category}
                </span>
                
                <h1 className="text-4xl md:text-5xl lg:text-5xl font-extrabold text-white tracking-tight mb-6">
                    {title}
                </h1>
                
                <p className="text-[#94a3b8] text-lg leading-relaxed mb-8 max-w-md">
                    {description}
                </p>
                
                <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
                    <Link 
                        href={link1}
                        target="_blank"
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#3b82f6] hover:bg-blue-500 text-white font-semibold transition-colors shadow-lg shadow-blue-500/20 text-base"
                    >
                        <Icon1 size={16} strokeWidth={2.5} />
                        {action1}
                    </Link>
                    
                    <Link 
                        href={link2}
                        target="_blank"
                        className="flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-[#1e293b] hover:bg-[#334155] border border-white/5 text-white font-semibold transition-colors text-base"
                    >
                        <Icon2 size={16} strokeWidth={2.5} />
                        {action2}
                    </Link>
                </div>
            </div>
        </div>
    );
}
