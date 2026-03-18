"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    className?: string;
}

export default function FadeIn({ children, delay = 0, className = "" }: FadeInProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40 }} // Starts invisible and slightly pushed down
            whileInView={{ opacity: 1, y: 0 }} // Fades in and moves up
            viewport={{ once: true, margin: "-100px" }} // Triggers when 100px scrolled into view, happens only once
            transition={{ duration: 0.7, delay, ease: "easeOut" }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
