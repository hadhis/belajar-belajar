import { useState } from "react";
import GalleryCard from "./GalleryCard";
import GalleryEmpty from "./GalleryEmpty";
import { galleryData } from "../../data/galleryData";

import type {
    GalleryCategory,
    GalleryItem,
} from "../../types/galleryTypes";

interface GalleryGridProps {
    selectedCategory: GalleryCategory;
}

export default function GalleryGrid({
    selectedCategory,
}: GalleryGridProps) {
    const [selectedItem, setSelectedItem] =
        useState<GalleryItem | null>(null);

    const filteredGallery = galleryData.filter((item) => {
        return (
            selectedCategory === "semua" ||
            item.category === selectedCategory
        );
    });

    if (filteredGallery.length === 0) {
        return <GalleryEmpty />;
    }

    return (
        <>
            <section className="bg-slate-50 py-16 sm:py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredGallery.map((item, index) => (
                            <GalleryCard
                                key={item.id}
                                item={item}
                                index={index}
                                onClick={() => setSelectedItem(item)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {selectedItem && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
                    role="dialog"
                    aria-modal="true"
                    aria-label={selectedItem.title}
                    onClick={() => setSelectedItem(null)}
                >
                    <div
                        className="relative w-full max-w-4xl overflow-hidden rounded-3xl bg-white shadow-2xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setSelectedItem(null)}
                            className="absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-slate-950/70 text-2xl text-white transition hover:bg-slate-950"
                            aria-label="Tutup galeri"
                        >
                            ×
                        </button>

                        <img
                            src={selectedItem.image}
                            alt={selectedItem.title}
                            className="max-h-[65vh] w-full object-cover"
                        />

                        <div className="p-6 sm:p-8">
                            <span className="inline-flex rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-emerald-700">
                                {selectedItem.category}
                            </span>

                            <h2 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">
                                {selectedItem.title}
                            </h2>

                            <p className="mt-3 leading-7 text-slate-600">
                                {selectedItem.description}
                            </p>

                            <div className="mt-5 flex flex-wrap gap-4 text-sm text-slate-500">
                                <span>{selectedItem.date}</span>
                                <span>{selectedItem.location}</span>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}