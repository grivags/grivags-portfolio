// src/components/projects/ProjectFooterCTA.tsx

import { LucideIcon } from "lucide-react";

interface CTAButton {
    label: string;
    icon: LucideIcon;
    onClick?: () => void;
    href?: string;
    variant?: "primary" | "secondary";
}

interface ProjectFooterCTAProps {
    title: string;
    description: string;
    buttons: CTAButton[];
}

export default function ProjectFooterCTA({ title, description, buttons }: ProjectFooterCTAProps) {
    return (
        <div className="w-full bg-[#121B2B] border border-white/5 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 mb-12">
            
            <div className="flex flex-col items-start max-w-xl">
                <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
                <p className="text-[14px] text-[#64748b]">
                    {description}
                </p>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full md:w-auto shrink-0">
                {buttons.map((button, index) => {
                    const Icon = button.icon;
                    const isPrimary = button.variant === "primary";
                    const className = isPrimary
                        ? "flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#3b82f6] text-white font-semibold hover:bg-blue-500 transition-colors w-full sm:w-auto shadow-lg shadow-blue-500/20 text-sm"
                        : "flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white text-black font-semibold hover:bg-zinc-200 transition-colors w-full sm:w-auto text-sm";
                    
                    if (button.href) {
                        return (
                            <a 
                                key={index} 
                                href={button.href} 
                                target="_blank" 
                                rel="noopener noreferrer" 
                                className={className}
                            >
                                <Icon size={16} strokeWidth={2.5} />
                                {button.label}
                            </a>
                        );
                    }
                    
                    return (
                        <button 
                            key={index} 
                            onClick={button.onClick} 
                            className={className}
                        >
                            <Icon size={16} strokeWidth={2.5} />
                            {button.label}
                        </button>
                    );
                })}
            </div>
            
        </div>
    );
}
