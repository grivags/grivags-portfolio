// src/components/projects/ProjectGallery.tsx

import Image, { StaticImageData } from "next/image";

interface GalleryImage {
    src: StaticImageData;
    alt: string;
}

interface ProjectGalleryProps {
    title: string;
    images: GalleryImage[];
}

export default function ProjectGallery({ title, images }: ProjectGalleryProps) {
    return (
        <section className="mb-24">
            <h2 className="text-3xl font-extrabold text-white mb-10 tracking-tight">
                {title}
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {images.map((image, index) => (
                    <div 
                        key={index} 
                        className="relative rounded-3xl overflow-hidden border border-white/5 shadow-2xl transition-all hover:scale-[1.01] duration-500 bg-[#0d1526]"
                    >
                        <Image 
                            src={image.src} 
                            alt={image.alt} 
                            className="object-cover w-full h-auto opacity-90 transition-opacity hover:opacity-100 duration-500"
                            placeholder="blur"
                            blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII="
                        />
                    </div>
                ))}
            </div>
        </section>
    );
}
