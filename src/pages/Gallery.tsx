import { useState } from "react";

import {
    GalleryHero,
    GalleryFilter,
    GalleryGrid,
    GalleryCTA,
} from "../components/gallery";

import type { GalleryCategory } from "../types/galleryTypes";

export default function Gallery() {
    const [selectedCategory, setSelectedCategory] =
        useState<GalleryCategory>("semua");

    return (
        <main className="overflow-hidden bg-slate-50">
            <GalleryHero />

            <GalleryFilter
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
            />

            <GalleryGrid selectedCategory={selectedCategory} />

            <GalleryCTA />
        </main>
    );
}
