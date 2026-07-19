import { useState } from "react";

import {
    AchievementHero,
    AchievementStats,
    AchievementFilter,
    AchievementTimeline,
    AchievementCTA,
} from "../../components/profile/prestasi";

import AchievementGrid from "../../components/profile/prestasi/AchievementGrid";

interface AchievementCategory {
    label: string;
    value: string;
}

const categories: AchievementCategory[] = [
    {
        label: "Semua Prestasi",
        value: "semua",
    },
    {
        label: "Akademik",
        value: "akademik",
    },
    {
        label: "Keagamaan",
        value: "keagamaan",
    },
    {
        label: "Olahraga",
        value: "olahraga",
    },
    {
        label: "Seni dan Budaya",
        value: "seni-budaya",
    },
];

export default function Prestasi() {
    const [selectedCategory, setSelectedCategory] = useState("semua");
    const [searchQuery, setSearchQuery] = useState("");

    return (
        <main className="overflow-hidden bg-slate-50">
            <AchievementHero />

            <AchievementStats />

            <AchievementFilter
                categories={categories}
                selectedCategory={selectedCategory}
                searchQuery={searchQuery}
                onCategoryChange={setSelectedCategory}
                onSearchChange={setSearchQuery}
            />

            <AchievementGrid
                selectedCategory={selectedCategory}
                searchQuery={searchQuery}
            />

            <AchievementTimeline />

            <AchievementCTA />
        </main>
    );
}