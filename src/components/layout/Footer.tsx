// src/components/Footer.tsx

import { Terminal, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-[#0d1526] border-t border-white/5 py-6 px-6 lg:px-12 mt-auto">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
                
                {/* Logo Section */}
                {/* <div className="flex items-center gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#3b82f6] text-white">
                        <Terminal size={18} strokeWidth={2.5} />
                    </div>
                    <span className="text-white font-bold tracking-widest uppercase text-sm">
                        GRIV
                    </span>
                </div> */}

                {/* Copyright Text */}
                <div className="text-[13px] text-[#64748b]">
                    © 2026 Griv. All rights reserved. Built with precision.
                </div>

                {/* Social Icons */}
                <div className="flex items-center gap-4">
                    <a href="#" className="text-[#64748b] hover:text-white transition-colors" aria-label="GitHub">
                        <Github size={20} strokeWidth={2} />
                    </a>
                    <a href="#" className="text-[#64748b] hover:text-white transition-colors" aria-label="LinkedIn">
                        <Linkedin size={20} strokeWidth={2} />
                    </a>
                    <a href="#" className="text-[#64748b] hover:text-white transition-colors" aria-label="Email">
                        <Mail size={20} strokeWidth={2} />
                    </a>
                </div>

            </div>
        </footer>
    );
}
