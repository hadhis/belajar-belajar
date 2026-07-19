import { Search } from "lucide-react";

export interface AchievementFilterOption {
    label: string;
    value: string;
}

interface AchievementFilterProps {
    categories: AchievementFilterOption[];
    selectedCategory: string;
    searchQuery: string;
    onCategoryChange: (category: string) => void;
    onSearchChange: (query: string) => void;
}

export default function AchievementFilter({
    categories,
    selectedCategory,
    searchQuery,
    onCategoryChange,
    onSearchChange,
}: AchievementFilterProps) {
    return (
        <section className="bg-white py-8">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col gap-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm lg:flex-row lg:items-center lg:justify-between">
                    <div className="flex flex-wrap gap-2">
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
                                    className={`
                                        rounded-full px-4 py-2 text-sm font-semibold
                                        transition duration-200
                                        ${isActive
                                            ? "bg-emerald-600 text-white shadow-md"
                                            : "bg-slate-100 text-slate-600 hover:bg-emerald-50 hover:text-emerald-700"
                                        }
                                    `}
                                >
                                    {category.label}
                                </button>
                            );
                        })}
                    </div>

                    <div className="relative w-full lg:max-w-sm">
                        <Search
                            size={18}
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            type="search"
                            value={searchQuery}
                            onChange={(event) =>
                                onSearchChange(event.target.value)
                            }
                            placeholder="Cari prestasi..."
                            className="
                                w-full rounded-2xl border border-slate-200
                                bg-slate-50 py-3 pl-11 pr-4 text-sm
                                text-slate-700 outline-none transition
                                placeholder:text-slate-400
                                focus:border-emerald-500
                                focus:bg-white
                                focus:ring-4 focus:ring-emerald-100
                            "
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}