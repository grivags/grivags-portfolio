// src/components/TechnicalArsenal.tsx

import { technicalSkills } from "@/data/technical";
import TechnicalCard from "@/components/ui/TechnicalCard";

export default function TechnicalArsenal() {
    return (
        <section id="arsenal" className="relative pb-20 overflow-hidden bg-background">
            <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                <h3 className="text-3xl md:text-3xl font-bold tracking-tight text-foreground mb-2">Technical Arsenal</h3>
                <p className="text-base text-foreground/70 mb-12">Tools and technologies I use to build and secure applications</p>
            </div>
            <div className="relative z-10 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {technicalSkills.map((tech, index) => (
                        <TechnicalCard key={index} data={tech} />
                    ))}
                </div>
            </div>
        </section>
    )
}