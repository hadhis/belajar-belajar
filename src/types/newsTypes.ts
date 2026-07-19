
/**
 * Kategori berita
 */
export type NewsCategoryValue =
    | "semua"
    | "yayasan"
    | "pendidikan"
    | "prestasi"
    | "kegiatan"
    | "pengumuman"
    | "ppdb";

/**
 * Data berita
 */
export interface NewsItem {
    /** ID unik */
    id: number;

    /** Judul berita */
    title: string;

    /** Slug untuk URL */
    slug: string;

    /** Ringkasan berita */
    excerpt: string;

    /** Isi lengkap berita (opsional) */
    content?: string;

    /** Gambar utama */
    image: string;

    /** Kategori */
    category: Exclude<NewsCategoryValue, "semua">;

    /** Penulis */
    author: string;

    /** Tanggal yang ditampilkan */
    publishedAt: string;

    /** Tanggal untuk proses sorting */
    createdAt: string;

    /** Waktu membaca (menit) */
    readingTime?: number;

    /** Jumlah dilihat */
    views?: number;

    /** Berita pilihan redaksi */
    isFeatured?: boolean;

    /** Tag berita */
    tags?: string[];

    /** Lokasi kegiatan */
    location?: string;

    /** Nama unit pendidikan */
    unit?: string;

    /** Status publikasi */
    status?: "draft" | "published";

    /** SEO */
    seoTitle?: string;
    seoDescription?: string;
}

/**
 * Props NewsCard
 */
export interface NewsCardProps {
    news: NewsItem;
}

/**
 * Props NewsGrid
 */
export interface NewsGridProps {
    news: NewsItem[];
}

/**
 * Props LatestNews
 */
export interface LatestNewsProps {
    news: NewsItem[];
    limit?: number;
    title?: string;
    description?: string;
    showViewAll?: boolean;
    className?: string;
}

/**
 * Props PopularNews
 */
export interface PopularNewsProps {
    news: NewsItem[];
    limit?: number;
    title?: string;
    showHeaderLink?: boolean;
    className?: string;
}

/**
 * Props EditorChoice
 */
export interface EditorChoiceProps {
    news: NewsItem[];
    limit?: number;
    title?: string;
    description?: string;
    className?: string;
}

/**
 * Props Sidebar
 */
export interface NewsSidebarProps {
    news: NewsItem[];
    onSearch?: (keyword: string) => void;
}

/**
 * Props Newsletter
 */
export interface NewsNewsletterProps {
    title?: string;
    description?: string;
    className?: string;
    compact?: boolean;
    onSubscribe?: (email: string) => void;
}

/**
 * Props Pagination
 */
export interface NewsPaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    siblingCount?: number;
    className?: string;
}

/**
 * Props Empty State
 */
export interface NewsEmptyProps {
    title?: string;
    description?: string;
    keyword?: string;
    showResetButton?: boolean;
    onReset?: () => void;
    className?: string;
}