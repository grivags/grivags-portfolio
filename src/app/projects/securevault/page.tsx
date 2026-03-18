import FadeIn from "@/components/ui/FadeIn";
import Breadcrumb from "@/components/ui/Breadcrumb";
import { Shield, Lock, Server, Cloud } from "lucide-react";

export const metadata = {
    title: "SecureVault | Project Details",
    description: "Cloud-native encryption service utilizing zero-knowledge architecture.",
};

export default function SecureVaultPage() {
    return (
        <div className="min-h-screen bg-background pt-24 pb-20 px-6 lg:px-12 bg-[#0a0f18] text-foreground">
            <div className="max-w-4xl mx-auto w-full">
                
                {/* Breadcrumb Navigation */}
                <Breadcrumb 
                    category="Projects"
                    title="SecureVault"
                />
                
                <FadeIn delay={0.1}>
                    <section className="mt-12 mb-20 text-center lg:text-left">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#4F86F7]/10 border border-[#4F86F7]/20 text-[#4F86F7] text-xs font-bold uppercase tracking-wider mb-6">
                            <Shield size={14} />
                            Active Research
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-white mb-8 tracking-tighter">
                            SecureVault
                        </h1>
                        <p className="text-xl text-zinc-400 max-w-2xl leading-relaxed mb-10">
                            Cloud-native encryption service utilizing zero-knowledge architecture. 
                            Protects enterprise data across multi-cloud environments with hardware security modules.
                        </p>
                    </section>
                </FadeIn>

                <FadeIn delay={0.2}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
                        <div className="p-8 rounded-2xl bg-[#131c30]/40 border border-white/[0.05]">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Lock size={20} className="text-[#4F86F7]" />
                                Objective
                            </h3>
                            <p className="text-zinc-400 leading-relaxed">
                                Establish a zero-trust environment for multi-cloud data storage where keys are never 
                                exposed to the cloud provider, ensured by decentralized HSMs.
                            </p>
                        </div>
                        <div className="p-8 rounded-2xl bg-[#131c30]/40 border border-white/[0.05]">
                            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                                <Server size={20} className="text-[#4F86F7]" />
                                Outcome
                            </h3>
                            <p className="text-zinc-400 leading-relaxed">
                                Achieved 99.99% data integrity verification across AWS, Azure, and GCP while maintaining 
                                sub-100ms encryption/decryption latency.
                            </p>
                        </div>
                    </div>
                </FadeIn>

                <FadeIn delay={0.3}>
                    <div className="bg-[#131c30]/40 border border-white/[0.05] rounded-3xl p-10 md:p-16 mb-20">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="w-12 h-12 rounded-2xl bg-[#4F86F7]/10 flex items-center justify-center border border-[#4F86F7]/20">
                                <Cloud size={24} className="text-[#4F86F7]" />
                            </div>
                            <h2 className="text-3xl font-bold text-white tracking-tight">Core Architecture</h2>
                        </div>
                        <div className="space-y-6">
                            {[
                                "Decentralized Key Management via Hardware Security Modules (HSM)",
                                "Zero-Knowledge Data Sharding Across Multiple Regions",
                                "Continuous Integrity Auditing with Merkle Tree Verifications",
                                "Role-Based Access Control (RBAC) with Time-Bound Clearances"
                            ].map((item, i) => (
                                <div key={i} className="flex items-start gap-4">
                                    <div className="w-1.5 h-1.5 rounded-full bg-[#4F86F7] mt-2.5 shrink-0 shadow-[0_0_8px_#4F86F7]" />
                                    <span className="text-zinc-300 text-lg">{item}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </FadeIn>
            </div>
        </div>
    );
}
