// src/components/Navbar.tsx
"use client";

import Link from "next/link";
// import { ThemeToggle }from "@/components/providers/ThemeToggle";
import { Terminal } from "lucide-react";

export default function Navbar() {
    return(
        <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-background/60 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

                {/* Branding */}
                <Link href="/" className="group flex items-center gap-3">
                    <div className="w-6 h-6 bg-[#4F86F7] rounded flex items-center justify-center">
                        <Terminal size={18} color="white" strokeWidth={3} />
                    </div>
                    <span className="font-bold text-xl tracking-tight text-white group-hover:text-zinc-300 transition-colors">
                        Griv
                    </span>
                </Link>

                {/* Links & Resume Button */}
                <div className="hidden md:flex items-center gap-6">
                    {/* Navigation Links */}
                    <div className="flex items-center gap-6 text-sm font-semibold text-white">
                        <Link href="#work" className="hover:text-blue-500 transition-colors">Work</Link>
                        <Link href="#arsenal" className="hover:text-blue-500 transition-colors">Arsenal</Link>
                        <Link href="#about" className="hover:text-blue-500 transition-colors">About</Link>
                        <Link href="#contact" className="hover:text-blue-500 transition-colors">Contact</Link>
                    </div>

                    {/* Theme Toggle Button */}
                    {/* <ThemeToggle /> */}

                    {/* Resume Button */}
                    <Link
                        href="/resume.pdf"
                        target="_blank"
                        className="px-5 py-1.5 text-sm font-bold text-white bg-[#4F86F7] hover:bg-blue-600 rounded-lg transition-all"
                    >
                        Resume
                    </Link>
                </div>

                {/* Mobile Menu Icon */}
                <button className="md:hidden text-white hover:text-blue-500">
                    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="4" x2="20" y1="12" y2="12" />
                        <line x1="4" x2="20" y1="6" y2="6" />
                        <line x1="4" x2="20" y1="18" y2="18" />
                    </svg>
                </button>
            </div>
        </nav>
    );
}