
import type { GalleryCategory } from "../../types/galleryTypes";
export type { GalleryCategory } from "../../types/galleryTypes";

interface GalleryFilterProps {
    selectedCategory: GalleryCategory;
    onCategoryChange: (category: GalleryCategory) => void;
}

const categories: {
    label: string;
    value: GalleryCategory;
}[] = [
        { label: "Semua", value: "semua" },
        { label: "Kegiatan", value: "kegiatan" },
        { label: "Pendidikan", value: "pendidikan" },
        { label: "Keagamaan", value: "keagamaan" },
        { label: "Prestasi", value: "prestasi" },
        { label: "Fasilitas", value: "fasilitas" },
    ];

export default function GalleryFilter({
    selectedCategory,
    onCategoryChange,
}: GalleryFilterProps) {
    return (
        <section className="border-b border-slate-200 bg-white py-6">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-wrap justify-center gap-3">
                    {categories.map((category) => {
                        const isActive =
                            selectedCategory === category.value;

                        return (
                            <button
                                key={category.value}
                                type="button"
                                onClick={() =>
                                    onCategoryChange(category.value)
                                }
                                className={`rounded-full px-5 py-2.5 text-sm font-semibold transition ${isActive
                                    ? "bg-emerald-700 text-white shadow-md"
                                    : "border border-slate-200 bg-white text-slate-600 hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700"
                                    }`}
                            >
                                {category.label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
