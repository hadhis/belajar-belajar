
export type AchievementLevel =
    | "Sekolah"
    | "Kecamatan"
    | "Kabupaten"
    | "Provinsi"
    | "Nasional"
    | "Internasional";

export interface AchievementItem {
    id: number;
    title: string;
    category: string;
    level: AchievementLevel;
    year: string;
    location: string;
    image: string;
    winner: string;
    description: string;
    badge?: string;
}