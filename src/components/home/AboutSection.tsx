// src/components/AboutSection.tsx

import AboutCard from "@/components/ui/AboutCard";

export default function AboutSection() {
    return (
        <section id="about" className="relative py-28 bg-[#0B1120] flex flex-col items-center justify-center px-6 lg:px-12 text-center overflow-hidden">
            <div className="max-w-3xl mx-auto z-10">
                <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                    Secure, Scalable, Sophisticated.
                </h2>
                
                <div className="w-16 h-1 bg-[#3b82f6] mx-auto rounded-full mb-12"></div>
                
                <p className="text-[17px] md:text-[18px] text-[#94a3b8] leading-relaxed mb-8">
                    I&apos;m Griv, a software engineer with a <span className="text-[#3b82f6]">paranoid edge</span>. I believe that performance means nothing if the system isn&apos;t secure by design. My approach bridges the gap between full-stack architecture and proactive security, combining modern frameworks with rigorous vulnerability analysis to build applications that don&apos;t just work, they endure.
                </p>
                
                <p className="text-[17px] md:text-[18px] text-[#94a3b8] leading-relaxed mb-16">
                    Beyond the terminal, I find precision in the details. Whether it&apos;s dialing in the perfect <span className="text-white font-medium">morning coffee</span>, configuring the ideal <span className="text-white font-medium">workspace</span>, or executing precise strategies in <span className="text-white font-medium">tactical gaming</span>, I believe how we solve problems under pressure directly dictates the quality of our code.
                </p>
                
                <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                    {/* Card 1 */}
                    <AboutCard
                        category="PASSION"
                        title="Brew Coffee"
                        description="Precision in every brew."
                        icon="Coffee"
                    />
                    
                    {/* Card 2 */}
                    <AboutCard
                        category="HOBBY"
                        title="Workspace Customization"
                        description="Aesthetic functionality."
                        icon="Monitor"
                    />

                    {/* Card 3 */}
                    <AboutCard
                        category="GAMING"
                        title="Tactical Gaming"
                        description="Strategy under pressure."
                        icon="Gamepad2"
                    />
                    
                </div>
            </div>
        </section>
    );
}
