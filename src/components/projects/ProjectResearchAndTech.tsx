import { LucideIcon } from "lucide-react";

interface TechItem {
    icon: LucideIcon;
    label: string;
}

interface ProjectResearchAndTechProps {
    leftTitle: string;
    leftQuote?: string;
    leftQuoteIcon?: LucideIcon;
    leftBadgeTitle?: string;
    leftBadgeSubtitle?: string;
    leftDescription: string;
    techStack: TechItem[];
}

export default function ProjectResearchAndTech({
    leftTitle,
    leftQuote,
    leftQuoteIcon: LeftQuoteIcon,
    leftBadgeTitle,
    leftBadgeSubtitle,
    leftDescription,
    techStack
}: ProjectResearchAndTechProps) {
    return (
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
            
            {/* Left Section */}
            <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white mb-6">{leftTitle}</h3>
                
                {leftQuote && (
                    <div className="p-6 rounded-2xl bg-[#121B2B] border border-white/5 mb-6 relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#3b82f6]"></div>
                        <p className="text-base italic text-[#94a3b8] leading-relaxed mb-5">
                            &quot;{leftQuote}&quot;
                        </p>
                        
                        {(leftBadgeTitle || LeftQuoteIcon) && (
                            <div className="flex items-center gap-3">
                                {LeftQuoteIcon && (
                                    <div className="w-8 h-8 rounded-full bg-[#3b82f6] flex items-center justify-center text-white shrink-0">
                                        <LeftQuoteIcon size={16} />
                                    </div>
                                )}
                                <div className="flex flex-col">
                                    <span className="text-sm font-bold text-white">{leftBadgeTitle}</span>
                                    <span className="text-xs text-[#64748b]">{leftBadgeSubtitle}</span>
                                </div>
                            </div>
                        )}
                    </div>
                )}
                
                <p className="text-base text-[#64748b] leading-relaxed">
                    {leftDescription}
                </p>
            </div>
            
            {/* Right: Tech Stack */}
            <div className="flex flex-col">
                <h3 className="text-xl font-bold text-white mb-6">Tech Stack</h3>
                
                <div className="flex flex-wrap gap-3">
                    {techStack.map((tech, index) => {
                        const Icon = tech.icon;
                        return (
                            <div 
                                key={index} 
                                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#1e293b]/50 border border-white/5 hover:bg-[#1e293b] transition-colors"
                            >
                                <Icon size={14} className="text-[#60A5FA]" />
                                <span className="text-sm font-semibold text-white">{tech.label}</span>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
