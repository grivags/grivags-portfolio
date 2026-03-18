// src/components/jsproperty/JSPropertyGallery.tsx

import ProjectGallery from "../projects/ProjectGallery";
import MapImg from "@/images/JSProperty_Map.png";
import AnalyticsImg from "@/images/JSProperty_Analytics.png";

export default function JSPropertyGallery() {
    const images = [
        { src: MapImg, alt: "Property Discovery Map" },
        { src: AnalyticsImg, alt: "Property Analytics Dashboard" }
    ];

    return (
        <ProjectGallery
            title="Interface Gallery"
            images={images}
        />
    );
}
