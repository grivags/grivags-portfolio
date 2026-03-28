// src/components/ui/Tag.tsx

interface TagProps {
    label: string;
    showHash?: boolean;
    className?: string;
}

export default function Tag({ label, showHash = false, className = "" }: TagProps) {
    return (
        <span
            className={`px-3 py-1.5 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[#4F86F7]/10 text-[#4F86F7] ${className}`}
        >
            {showHash ? `#${label}` : label}
        </span>
    );
}
