// src/components/projects/ProjectFeatures.tsx

import { LucideIcon } from "lucide-react";

interface Feature {
    icon: LucideIcon;
    title: string;
    description: string;
}

interface ProjectFeaturesProps {
    features: Feature[];
}

export default function ProjectFeatures({ features }: ProjectFeaturesProps) {
    return (
        <section className="mb-24">
            <div className="flex items-center gap-4 mb-12">
                <div className="h-[1px] flex-1 bg-white/5"></div>
                <h2 className="text-xl font-bold text-white tracking-wide">Key Features</h2>
                <div className="h-[1px] flex-1 bg-white/5"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {features.map((feature, index) => {
                    const Icon = feature.icon;
                    return (
                        <div key={index} className="p-8 rounded-2xl bg-[#0d1526]/50 border border-white/5 hover:bg-[#121B2B] transition-colors">
                            <div className="w-10 h-10 rounded-xl bg-[#1E3A8A]/30 flex items-center justify-center mb-6 text-[#60A5FA]">
                                <Icon size={18} strokeWidth={2.5} />
                            </div>
                            <h3 className="text-lg font-bold text-white mb-3">{feature.title}</h3>
                            <p className="text-base text-[#64748b] leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
