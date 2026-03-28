import { StaticImageData } from "next/image";

export interface TechStack {
    name: string;
    icon?: string;
}

export interface TechSkill {
    name: string;
    rating: number;
}

// Projects

export interface Project {
    id: string;
    title: string;
    slug: string;
    category: string;

    // High-level overview for the gallery.
    description: string;
    thumbnail: string | StaticImageData;
    tags: string[];
    
    // Technical deep-dive detail page.
    details: {
        problemStatement: string;
        solution: string;
        architecture: string[];
        techStack: TechStack[];
    };

    // Professional Links
    githubUrl?: string;
    paperUrl?: string;
    liveDemo?: string;

    // Metadata
    isFeatured: boolean;
    active: boolean;
    completionDate: string;
}

// Technical Arsenal
export interface Technical {
    name: string;
    skills: TechSkill[];
}