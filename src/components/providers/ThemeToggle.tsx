// src/components/ThemeToggle.tsx
"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";

function useIsClient() {
    return useSyncExternalStore(
        () => () => {},
        () => true,
        () => false,
    )
}

export function ThemeToggle() {
    const { theme, setTheme } = useTheme();
    const isClient = useIsClient();
    
    if (!isClient) return (
        <div className="p-2 w-9 h-9" />
    );

    return (
        <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="p-2 rounded-lg bg-accent/10 hover:bg-accent/20 transition-colors text-accent border border-accent/20"
            aria-label="Toggle theme"
        >
            {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>
    )
}