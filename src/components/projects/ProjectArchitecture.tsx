// src/components/projects/ProjectArchitecture.tsx

import Image, { StaticImageData } from "next/image";

interface TechTag {
    label: string;
    dotColor: string;
}

interface ProjectArchitectureProps {
    title: string;
    description: string;
    techTags: TechTag[];
    image: StaticImageData;
}

export default function ProjectArchitecture({ title, description, techTags, image }: ProjectArchitectureProps) {
    return (
        <section className="mb-24 p-10 rounded-[32px] bg-[#0d1526]/80 border border-white/5 shadow-2xl overflow-hidden">
            <div className="flex flex-col lg:flex-row gap-12 items-center">
                {/* Left Content */}
                <div className="w-full lg:w-1/2 flex flex-col items-start">
                    <h2 className="text-3xl font-extrabold text-white mb-6 tracking-tight">
                        {title}
                    </h2>
                    
                    <p className="text-[#94a3b8] text-base leading-relaxed mb-10 max-w-lg">
                        {description}
                    </p>
                    
                    <div className="flex flex-wrap gap-3">
                        {techTags.map((tag, index) => (
                            <div 
                                key={index} 
                                className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#1e293b]/50 border border-white/5 hover:bg-[#1e293b] transition-colors"
                            >
                                <div 
                                    className="w-2 h-2 rounded-full" 
                                    style={{ backgroundColor: tag.dotColor }}
                                />
                                <span className="text-sm font-bold text-white tracking-wide">{tag.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                {/* Right Image */}
                <div className="w-full lg:w-1/2 relative rounded-2xl overflow-hidden border border-white/5 shadow-xl bg-[#0a0f18]/30">
                    <Image 
                        src={image} 
                        alt={title} 
                        className="object-cover w-full h-auto opacity-90 transition-opacity hover:opacity-100 duration-500"
                        placeholder="blur"
                        blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                    />
                </div>
            </div>
        </section>
    );
}
