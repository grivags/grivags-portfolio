// src/components/TechnicalCard.tsx

import { Technical } from "@/types";
import { Layout, LucideIcon, ShieldCheck, SquareTerminal } from "lucide-react";

interface TechnicalCardProps {
    data: Technical;
}

const iconMap: Record<string, LucideIcon> = {
    "Core Engineering": SquareTerminal,
    "Front End": Layout,
    "Security & Infrastructure": ShieldCheck,
};

export default function TechnicalCard({ data }: TechnicalCardProps) {
    const Icon = iconMap[data.name] || SquareTerminal;

    return (
        <div className="group relative flex flex-col bg-[#131c30]/40 border border-white/[0.05] border-t-4 border-t-[#4F86F7] rounded-2xl overflow-hidden">
            {/* Title */}
            <div className="flex flex-row items-center p-6 gap-2">
                <Icon size={24} color="#4F86F7" />
                <h4 className="text-xl font-bold text-foreground tracking-tight">{data.name}</h4>
            </div>

            {/* Skills List */}
            <div className="px-6 pb-8 space-y-6">
                {data.skills.map((skill, index) => (
                    <div key={index} className="flex items-center gap-4">
                        <span className="text-sm font-medium text-foreground/60 w-32 shrink-0">
                            {skill.name}
                        </span>

                        <div className="relative h-1.5 flex-1 bg-white/[0.03] rounded-full overflow-hidden">
                            <div 
                                className="absolute left-0 top-0 h-full bg-[#4F86F7] rounded-full"
                                style={{ width: `${skill.rating * 10}%` }}
                            />
                        </div>
                    </div>
                ))}
            </div>

        </div>
    )
}
