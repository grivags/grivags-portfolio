// src/components/HeroSection.tsx

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Shield } from "lucide-react";
import ProfilePic from "@/images/Profile.jpg";

export default function HeroSection() {
    return (
        <section className="relative pb-20 pt-20 flex items-center overflow-hidden bg-background">
            {/* Background: Dot Grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:28px_28px]" />

            {/* Background: Blue radial glow top-center */}
            <div className="absolute top-[-100px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-[#4F86F7] opacity-10 blur-[140px] rounded-full pointer-events-none" />

            {/* Main Content Container */}
            <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 w-full pt-28 pb-20">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* ── LEFT COLUMN ── */}
                    <div className="flex flex-col items-start">

                        {/* Status Pill */}
                        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-semibold text-zinc-300 mb-8 uppercase tracking-widest backdrop-blur-sm">
                            <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse shadow-[0_0_6px_#4ade80]" />
                            Available for new projects
                        </div>

                        {/* Headline */}
                        <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold tracking-tighter text-white leading-[1.05] mb-6">
                            Griv&nbsp;|&nbsp;Full-Stack
                            <br />
                            Engineer{" "}
                            {/* <span className="text-[#4F86F7]">&</span>
                            <br />
                            Cybersecurity
                            <br />
                            Researcher */}
                        </h1>

                        {/* Subtitle */}
                        <p className="text-[15px] text-zinc-400 leading-relaxed mb-10 max-w-md">
                            Specializing in secure, high-performance web applications
                            and vulnerability research. Building the future of the web,
                            one secure line at a time.
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
                            <Link
                                href="#work"
                                className="group inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-[#4F86F7] text-white text-sm font-bold hover:bg-blue-500 transition-all shadow-[0_0_24px_rgba(79,134,247,0.35)] hover:shadow-[0_0_32px_rgba(79,134,247,0.55)] w-full sm:w-auto"
                            >
                                Explore Work
                                <ArrowRight size={15} className="transition-transform group-hover:translate-x-0.5" />
                            </Link>

                            <Link
                                href="#contact"
                                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg bg-white/5 text-white text-sm font-bold border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all w-full sm:w-auto"
                            >
                                Get in Touch
                            </Link>
                        </div>
                    </div>

                    {/* ── RIGHT COLUMN ── */}
                    <div className="relative flex items-center justify-center">

                        {/* Profile Picture Card */} 
                        <div className="relative w-full max-w-[420px] aspect-[4/4.5] rounded-2xl bg-gradient-to-b from-[#131c30] to-[#0d1526] border border-white/[0.07] shadow-[0_0_80px_rgba(0,0,0,0.6)] flex items-center justify-center overflow-hidden">
                            
                            <Image
                                src={ProfilePic}
                                alt="Griv Profile"
                                className="object-cover w-full h-full"
                                priority
                            />

                            {/* Subtle inner glow on card (kept for visual consistency) */}
                            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[400px] bg-[#4F86F7] opacity-10 blur-[120px] rounded-full pointer-events-none mix-blend-screen" />
                        </div>

                        {/* Research Badge — bottom-left overlay */}
                        <div className="absolute bottom-0 left-0 -translate-x-10 translate-y-5 flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0d1526]/90 border border-white/[0.08] backdrop-blur-md shadow-xl">
                            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-[#4F86F7]/15 border border-[#4F86F7]/20">
                                <Shield size={14} className="text-[#4F86F7]" strokeWidth={1.5} />
                            </div>
                            <div className="flex flex-col leading-tight">
                                <span className="text-[9px] font-bold uppercase tracking-widest text-zinc-500">Research</span>
                                <span className="text-sm font-bold text-white">ICCSP 2026</span>
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}