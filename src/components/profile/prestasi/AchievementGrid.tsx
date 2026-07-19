import AchievementCard from "./AchievementCard";
import { achievements } from "./achievementData";

interface AchievementGridProps {
    selectedCategory: string;
    searchQuery: string;
}

export default function AchievementGrid({
    selectedCategory,
    searchQuery,
}: AchievementGridProps) {
    const filteredAchievements = achievements.filter((achievement) => {
        const categoryMatch =
            selectedCategory === "semua" ||
            achievement.category.toLowerCase() ===
            selectedCategory.toLowerCase();

        const searchMatch =
            achievement.title
                .toLowerCase()
                .includes(searchQuery.toLowerCase()) ||
            achievement.description
                .toLowerCase()
                .includes(searchQuery.toLowerCase());

        return categoryMatch && searchMatch;
    });

    return (
        <section className="py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {filteredAchievements.length > 0 ? (
                    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        {filteredAchievements.map((achievement) => (
                            <AchievementCard
                                key={achievement.id}
                                title={achievement.title}
                                category={achievement.category}
                                level={achievement.level}
                                year={achievement.year}
                                location={achievement.location}
                                image={achievement.image}
                                winner={achievement.winner}
                                description={achievement.description}
                                badge={achievement.badge}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-3xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
                        <h3 className="text-xl font-bold text-slate-800">
                            Prestasi tidak ditemukan
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                            Coba gunakan kategori atau kata pencarian yang
                            berbeda.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}