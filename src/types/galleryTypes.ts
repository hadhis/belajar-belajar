export type GalleryCategory =
    | "semua"
    | "kegiatan"
    | "pendidikan"
    | "keagamaan"
    | "prestasi"
    | "fasilitas";

export interface GalleryItem {
    id: number;
    title: string;
    description: string;
    category: Exclude<GalleryCategory, "semua">;
    image: string;
    date: string;
    location: string;
}