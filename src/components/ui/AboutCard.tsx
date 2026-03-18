// src/components/AboutCard.tsx

import { Coffee, LucideIcon, Monitor, Gamepad2 } from "lucide-react";

interface AboutCardProps {
    category: string;
    title: string;
    description: string;
    icon: string;
}

const iconMap: Record<string, LucideIcon> = {
    "Coffee": Coffee,
    "Monitor": Monitor,
    "Gaming": Gamepad2,
}

export default function AboutCard({ category, title, description, icon }: AboutCardProps) {
    const Icon = iconMap[icon] || Coffee;
    return (
        <div className="flex items-center gap-4 p-6 rounded-2xl bg-[#121B2B] border border-white/5 w-[320px] h-[120px] flex-shrink-0 text-left hover:bg-[#151f32] transition-colors shadow-lg shadow-black/20">
            <div className="flex items-center justify-center min-w-[48px] w-12 h-12 rounded-xl bg-[#1E3A8A]/30 text-[#60A5FA]">
                <Icon size={20} strokeWidth={2.5} />
            </div>
            <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-1">{category.toUpperCase()}</p>
                <h3 className="text-[16px] font-bold text-white mb-0.5">{title}</h3>
                <p className="text-[13px] text-[#64748b]">{description}</p>
            </div>
        </div>
    )
}
