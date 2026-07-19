import type { AchievementItem } from "./achievementTypes";

export const achievements: AchievementItem[] = [
    {
        id: 1,
        title: "Juara 1 Olimpiade Matematika",
        category: "Akademik",
        level: "Kabupaten",
        year: "2025",
        location: "Lombok Timur",
        image: "/images/prestasi/prestasi-1.jpg",
        winner: "Ahmad Fauzan",
        description:
            "Meraih juara pertama Olimpiade Matematika tingkat kabupaten.",
        badge: "Juara 1",
    },
    {
        id: 2,
        title: "Juara 2 Lomba Tahfiz",
        category: "Keagamaan",
        level: "Provinsi",
        year: "2024",
        location: "Mataram",
        image: "/images/prestasi/prestasi-2.jpg",
        winner: "Siti Aisyah",
        description:
            "Meraih juara kedua perlombaan tahfiz tingkat provinsi.",
        badge: "Juara 2",
    },
    {
        id: 3,
        title: "Juara 1 Futsal Pelajar",
        category: "Olahraga",
        level: "Kabupaten",
        year: "2024",
        location: "Lombok Timur",
        image: "/images/prestasi/prestasi-3.jpg",
        winner: "Tim Futsal Yayasan",
        description:
            "Meraih juara pertama kompetisi futsal antarpelajar.",
        badge: "Juara 1",
    },
];
