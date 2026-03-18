// src/components/Breadcrumb.tsx

import Link from "next/link";

interface BreadcrumbProps {
    category: string;
    title?: string;
}

export default function Breadcrumb({ category, title }: BreadcrumbProps) {
    return (
        <nav className="text-[12px] font-semibold mb-12 text-[#64748b]">
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="mx-2">{'>'}</span>
            <Link href="/projects" className="hover:text-white transition-colors">{category}</Link>
            {title && (
                <>
                    <span className="mx-2">{'>'}</span>
                    <span className="text-[#3b82f6]">{title}</span>
                </>
            )}
        </nav>
    )
}
