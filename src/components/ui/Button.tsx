// src/components/ui/Button.tsx

import Link from "next/link";
import { ReactNode } from "react";

interface ButtonProps {
    href?: string;
    onClick?: () => void;
    variant?: "primary" | "secondary";
    children: ReactNode;
    className?: string;
    external?: boolean;
}

const variants = {
    primary:
        "bg-[#4F86F7] text-white hover:bg-blue-500 shadow-[0_0_24px_rgba(79,134,247,0.35)] hover:shadow-[0_0_32px_rgba(79,134,247,0.55)]",
    secondary:
        "bg-white/5 text-white border border-white/10 hover:bg-white/10 hover:border-white/20",
};

const base =
    "inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-lg text-sm font-bold transition-all w-full sm:w-auto";

export default function Button({
    href,
    onClick,
    variant = "primary",
    children,
    className = "",
    external = false,
}: ButtonProps) {
    const classes = `${base} ${variants[variant]} ${className}`;

    if (href) {
        return (
            <Link
                href={href}
                className={classes}
                {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            >
                {children}
            </Link>
        );
    }

    return (
        <button onClick={onClick} className={classes}>
            {children}
        </button>
    );
}
