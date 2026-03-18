// src/components/ContactCTA.tsx

import { Mail, Clock, Send } from "lucide-react";

export default function ContactCTA() {
    return (
        <section id="contact" className="relative py-28 bg-[#0B1120] flex flex-col items-center justify-center px-6 lg:px-12 text-center overflow-hidden">
            <div className="relative w-full max-w-4xl mx-auto z-10 bg-[#121B2B] border border-white/5 rounded-3xl p-12 md:p-16 shadow-2xl overflow-hidden">
                
                {/* Background Icon Watermark */}
                <div className="absolute top-[-20px] right-[-20px] opacity-[0.03] text-white rotate-[-15deg] pointer-events-none">
                    <Send size={280} strokeWidth={1} />
                </div>

                <div className="relative z-10 flex flex-col items-center">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
                        Ready to secure your next project?
                    </h2>
                    
                    <p className="text-[17px] text-[#94a3b8] max-w-2xl mx-auto leading-relaxed mb-10">
                        Whether you need a resilient backend infrastructure or a complete full-stack solution built with a security-first mindset, I am currently open to new collaborations.
                    </p>
                    
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#3b82f6] hover:bg-[#2563eb] text-white font-semibold transition-colors w-full sm:w-auto">
                            <Mail size={18} strokeWidth={2.5} />
                            Email Me
                        </button>
                        
                        <button className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#1e293b] hover:bg-[#334155] text-white font-semibold transition-colors w-full sm:w-auto">
                            <Clock size={18} strokeWidth={2.5} />
                            Book a Call
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
