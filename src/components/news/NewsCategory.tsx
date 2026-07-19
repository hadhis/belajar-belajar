import {
    BookOpen,
    CalendarDays,
    GraduationCap,
    Megaphone,
    Newspaper,
    Sparkles,
    Trophy,
} from "lucide-react";

export type NewsCategoryValue =
    | "semua"
    | "yayasan"
    | "pendidikan"
    | "prestasi"
    | "kegiatan"
    | "pengumuman"
    | "ppdb";

interface NewsCategoryItem {
    label: string;
    value: NewsCategoryValue;
    icon: React.ElementType;
}

interface NewsCategoryProps {
    activeCategory: NewsCategoryValue;
    onCategoryChange: (category: NewsCategoryValue) => void;
}

const categories: NewsCategoryItem[] = [
    {
        label: "Semua",
        value: "semua",
        icon: Newspaper,
    },
    {
        label: "Yayasan",
        value: "yayasan",
        icon: Sparkles,
    },
    {
        label: "Pendidikan",
        value: "pendidikan",
        icon: BookOpen,
    },
    {
        label: "Prestasi",
        value: "prestasi",
        icon: Trophy,
    },
    {
        label: "Kegiatan",
        value: "kegiatan",
        icon: CalendarDays,
    },
    {
        label: "Pengumuman",
        value: "pengumuman",
        icon: Megaphone,
    },
    {
        label: "PPDB",
        value: "ppdb",
        icon: GraduationCap,
    },
];

export default function NewsCategory({
    activeCategory,
    onCategoryChange,
}: NewsCategoryProps) {
    return (
        <section className="bg-white py-8 sm:py-10">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-600">
                            Jelajahi Berita
                        </p>

                        <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
                            Kategori Berita
                        </h2>

                        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base">
                            Pilih kategori untuk menemukan berita dan informasi
                            yang Anda butuhkan.
                        </p>
                    </div>
                </div>

                <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0">
                    <div className="flex min-w-max gap-3 sm:grid sm:min-w-0 sm:grid-cols-3 lg:grid-cols-7">
                        {categories.map((category) => {
                            const Icon = category.icon;
                            const isActive =
                                activeCategory === category.value;

                            return (
                                <button
                                    key={category.value}
                                    type="button"
                                    onClick={() =>
                                        onCategoryChange(category.value)
                                    }
                                    aria-pressed={isActive}
                                    className={`
                                        group
                                        flex
                                        min-w-32
                                        items-center
                                        gap-3
                                        rounded-2xl
                                        border
                                        px-4
                                        py-4
                                        text-left
                                        transition-all
                                        duration-300
                                        sm:min-w-0
                                        sm:flex-col
                                        sm:justify-center
                                        sm:text-center
                                        ${isActive
                                            ? "border-emerald-600 bg-emerald-600 text-white shadow-lg shadow-emerald-600/20"
                                            : "border-slate-200 bg-white text-slate-700 shadow-sm hover:-translate-y-1 hover:border-emerald-300 hover:bg-emerald-50 hover:shadow-md"
                                        }
                                    `}
                                >
                                    <span
                                        className={`
                                            flex
                                            h-11
                                            w-11
                                            shrink-0
                                            items-center
                                            justify-center
                                            rounded-xl
                                            transition
                                            ${isActive
                                                ? "bg-white/15 text-white"
                                                : "bg-emerald-50 text-emerald-700 group-hover:bg-emerald-100"
                                            }
                                        `}
                                    >
                                        <Icon size={21} />
                                    </span>

                                    <span className="text-sm font-semibold">
                                        {category.label}
                                    </span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}