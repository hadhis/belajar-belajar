// src/pages/unit/ra/RANews.tsx

import {
    useMemo,
    useState,
    type FormEvent,
} from "react";
import {
    ArrowLeft,
    ArrowRight,
    Bell,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    Clock3,
    GraduationCap,
    Image as ImageIcon,
    Mail,
    Megaphone,
    Newspaper,
    Search,
    Send,
    Sparkles,
    Tag,
    Trophy,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

type NewsCategory =
    | "Semua"
    | "Pembelajaran"
    | "Kegiatan"
    | "Prestasi"
    | "Keagamaan"
    | "Pengumuman";

interface NewsItem {
    id: number;
    title: string;
    slug: string;
    category: Exclude<NewsCategory, "Semua">;
    excerpt: string;
    content?: string;
    date: string;
    readTime: string;
    author: string;
    image: string;
    featured?: boolean;
}

interface AgendaItem {
    id: number;
    title: string;
    date: string;
    time: string;
    location: string;
}

interface Announcement {
    id: number;
    title: string;
    description: string;
    date: string;
    important?: boolean;
}

const categories: NewsCategory[] = [
    "Semua",
    "Pembelajaran",
    "Kegiatan",
    "Prestasi",
    "Keagamaan",
    "Pengumuman",
];

const newsStats = [
    {
        id: 1,
        value: "50+",
        label: "Berita Terbit",
        icon: Newspaper,
    },
    {
        id: 2,
        value: "20+",
        label: "Kegiatan Sekolah",
        icon: CalendarDays,
    },
    {
        id: 3,
        value: "10+",
        label: "Prestasi Tercatat",
        icon: Trophy,
    },
    {
        id: 4,
        value: "5",
        label: "Kategori Informasi",
        icon: Tag,
    },
];

const newsItems: NewsItem[] = [
    {
        id: 1,
        title: "Kegiatan Belajar Mengenal Lingkungan Sekolah",
        slug: "belajar-mengenal-lingkungan-sekolah",
        category: "Pembelajaran",
        excerpt:
            "Peserta didik mengikuti kegiatan eksplorasi lingkungan sekolah untuk mengenal tumbuhan, kebersihan, dan berbagai benda di sekitar.",
        date: "8 Juli 2026",
        readTime: "4 menit",
        author: "Tim MTs NW Al Ikhlas",
        image: "/images/unit/mts/news/news-01.jpg",
        featured: true,
    },
    {
        id: 2,
        title: "MTs NW Al Ikhlas Gelar Kegiatan Hafalan Surah Pendek",
        slug: "kegiatan-hafalan-surah-pendek",
        category: "Keagamaan",
        excerpt:
            "Kegiatan hafalan surah pendek dilaksanakan secara bertahap dengan metode yang menyenangkan dan sesuai usia anak.",
        date: "3 Juli 2026",
        readTime: "3 menit",
        author: "Guru Kelas",
        image: "/images/unit/mts/news/news-02.jpg",
    },
    {
        id: 3,
        title: "Peserta Didik Raih Juara Lomba Mewarnai",
        slug: "juara-lomba-mewarnai",
        category: "Prestasi",
        excerpt:
            "Peserta didik MTs NW Al Ikhlas Bagik Payung berhasil meraih penghargaan dalam lomba mewarnai tingkat kecamatan.",
        date: "28 Juni 2026",
        readTime: "4 menit",
        author: "Tim Prestasi",
        image: "/images/unit/mts/news/news-03.jpg",
        featured: true,
    },
    {
        id: 4,
        title: "Kegiatan Senam Pagi dan Gerak Lagu",
        slug: "senam-pagi-dan-gerak-lagu",
        category: "Kegiatan",
        excerpt:
            "Senam pagi dilaksanakan untuk menjaga kesehatan, melatih koordinasi tubuh, dan meningkatkan semangat peserta didik.",
        date: "22 Juni 2026",
        readTime: "3 menit",
        author: "Tim RA NW",
        image: "/images/unit/mts/news/news-04.jpg",
    },
    {
        id: 5,
        title: "Pengumuman Jadwal Daftar Ulang Peserta Didik",
        slug: "jadwal-daftar-ulang",
        category: "Pengumuman",
        excerpt:
            "Orang tua peserta didik diminta memperhatikan jadwal dan dokumen yang harus dibawa saat proses daftar ulang.",
        date: "17 Juni 2026",
        readTime: "2 menit",
        author: "Panitia PPDB",
        image: "/images/unit/mts/news/news-05.jpg",
    },
    {
        id: 6,
        title: "Belajar Angka melalui Permainan Edukatif",
        slug: "belajar-angka-melalui-permainan",
        category: "Pembelajaran",
        excerpt:
            "Guru mengenalkan konsep angka, jumlah, dan pola melalui permainan sederhana yang melibatkan benda konkret.",
        date: "12 Juni 2026",
        readTime: "4 menit",
        author: "Guru Kelompok A",
        image: "/images/unit/mts/news/news-06.jpg",
    },
    {
        id: 7,
        title: "Peringatan Tahun Baru Islam Bersama Peserta Didik",
        slug: "peringatan-tahun-baru-islam",
        category: "Keagamaan",
        excerpt:
            "Kegiatan diisi dengan doa bersama, cerita islami, serta pengenalan nilai kebersamaan dan akhlak mulia.",
        date: "5 Juni 2026",
        readTime: "5 menit",
        author: "Tim Keagamaan",
        image: "/images/unit/mts/news/news-07.jpg",
    },
    {
        id: 8,
        title: "Kunjungan Edukasi ke Lingkungan Sekitar",
        slug: "kunjungan-edukasi",
        category: "Kegiatan",
        excerpt:
            "Peserta didik mengikuti kegiatan belajar di luar kelas untuk mengenal lingkungan secara langsung.",
        date: "29 Mei 2026",
        readTime: "4 menit",
        author: "Tim MI NW 01",
        image: "/images/unit/mts/news/news-08.jpg",
    },
    {
        id: 9,
        title: "Juara Hafalan Doa Harian Tingkat Kecamatan",
        slug: "juara-hafalan-doa-harian",
        category: "Prestasi",
        excerpt:
            "Prestasi membanggakan kembali diraih peserta didik melalui lomba hafalan doa harian.",
        date: "21 Mei 2026",
        readTime: "3 menit",
        author: "Tim Prestasi",
        image: "/images/unit/mts/news/news-09.jpg",
    },
    {
        id: 10,
        title: "Informasi Libur dan Awal Tahun Ajaran Baru",
        slug: "informasi-libur-tahun-ajaran-baru",
        category: "Pengumuman",
        excerpt:
            "Sekolah menyampaikan jadwal libur dan awal kegiatan pembelajaran tahun ajaran baru kepada orang tua.",
        date: "15 Mei 2026",
        readTime: "2 menit",
        author: "Administrasi MI NW 01",
        image: "/images/unit/mts/news/news-10.jpg",
    },
    {
        id: 11,
        title: "Kegiatan Membuat Kerajinan dari Kertas",
        slug: "membuat-kerajinan-kertas",
        category: "Pembelajaran",
        excerpt:
            "Kegiatan melipat dan menempel kertas membantu mengembangkan kreativitas dan kemampuan motorik halus.",
        date: "8 Mei 2026",
        readTime: "3 menit",
        author: "Guru Kelompok B",
        image: "/images/unit/mts/news/news-11.jpg",
    },
    {
        id: 12,
        title: "Pentas Seni Akhir Semester MTs NW Al Ikhlas",
        slug: "pentas-seni-akhir-semester",
        category: "Kegiatan",
        excerpt:
            "Peserta didik menampilkan gerak, lagu, hafalan, dan karya seni dalam kegiatan akhir semester.",
        date: "30 April 2026",
        readTime: "5 menit",
        author: "Tim Kegiatan",
        image: "/images/unit/mts/news/news-12.jpg",
    },
];

const agendaItems: AgendaItem[] = [
    {
        id: 1,
        title: "Pertemuan Orang Tua Peserta Didik",
        date: "18 Juli 2026",
        time: "08.30 WITA",
        location: "Aula MTs NW Al Ikhlas",
    },
    {
        id: 2,
        title: "Kegiatan Pengenalan Lingkungan Sekolah",
        date: "20 Juli 2026",
        time: "07.30 WITA",
        location: "Lingkungan MTs NW Al Ikhlas",
    },
    {
        id: 3,
        title: "Praktik Ibadah Bersama",
        date: "25 Juli 2026",
        time: "08.00 WITA",
        location: "Ruang Kelas",
    },
    {
        id: 4,
        title: "Lomba Kreativitas Anak",
        date: "2 Agustus 2026",
        time: "08.00 WITA",
        location: "Halaman Sekolah",
    },
];

const announcements: Announcement[] = [
    {
        id: 1,
        title: "Pendaftaran Peserta Didik Baru Masih Dibuka",
        description:
            "Pendaftaran tetap dibuka selama kuota peserta didik masih tersedia.",
        date: "10 Juli 2026",
        important: true,
    },
    {
        id: 2,
        title: "Pengumpulan Fotokopi Kartu Keluarga",
        description:
            "Orang tua diminta menyerahkan dokumen kepada bagian administrasi.",
        date: "7 Juli 2026",
    },
    {
        id: 3,
        title: "Pengambilan Seragam Peserta Didik",
        description:
            "Seragam dapat diambil melalui panitia sesuai jadwal yang telah ditentukan.",
        date: "4 Juli 2026",
    },
];

const popularNews = [
    newsItems[2],
    newsItems[0],
    newsItems[6],
    newsItems[8],
];

function getCategoryIcon(category: NewsCategory) {
    switch (category) {
        case "Pembelajaran":
            return BookOpen;
        case "Kegiatan":
            return Users;
        case "Prestasi":
            return Trophy;
        case "Keagamaan":
            return GraduationCap;
        case "Pengumuman":
            return Megaphone;
        default:
            return Newspaper;
    }
}

export default function MTSNews() {
    const [activeCategory, setActiveCategory] =
        useState<NewsCategory>("Semua");

    const [searchQuery, setSearchQuery] = useState("");
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    const featuredNews = newsItems.filter(
        (item) => item.featured,
    );

    const filteredNews = useMemo(() => {
        const normalizedQuery = searchQuery
            .trim()
            .toLowerCase();

        return newsItems.filter((item) => {
            const matchesCategory =
                activeCategory === "Semua" ||
                item.category === activeCategory;

            const matchesSearch =
                normalizedQuery.length === 0 ||
                item.title
                    .toLowerCase()
                    .includes(normalizedQuery) ||
                item.excerpt
                    .toLowerCase()
                    .includes(normalizedQuery) ||
                item.category
                    .toLowerCase()
                    .includes(normalizedQuery);

            return matchesCategory && matchesSearch;
        });
    }, [activeCategory, searchQuery]);

    const handleSubscribe = (
        event: FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();

        setIsSubscribed(true);
        setEmail("");
    };

    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mts"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Newspaper size={17} />
                            Berita dan Informasi
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Informasi Terbaru
                            <span className="block text-emerald-200">
                                MTs NW Al Ikhlas Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Ikuti berita pembelajaran, kegiatan, prestasi,
                            pengumuman, dan berbagai informasi terbaru dari MTs NW Al Ikhlas
                            Bagik Payung.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#daftar-berita"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Berita
                                <ArrowRight size={18} />
                            </a>

                            <a
                                href="#agenda"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Agenda Sekolah
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Berita pembelajaran",
                                "Agenda sekolah",
                                "Pengumuman terbaru",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="text-emerald-300"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/unit/mts/news/hero-news.jpg"
                                alt="Berita MTs NW Al Ikhlas Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Newspaper size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Pusat Informasi
                                    </p>

                                    <p className="font-black">
                                        Aktual dan Terpercaya
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-slate-50 to-transparent" />
            </section>

            {/* BREADCRUMB */}
            <section className="px-6 pt-10 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                        <Link
                            to="/"
                            className="transition hover:text-green-700"
                        >
                            Beranda
                        </Link>

                        <span>/</span>

                        <Link
                            to="/unit/mts"
                            className="transition hover:text-green-700"
                        >
                            MTs NW Al Ikhlas
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Berita
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {newsStats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.id}
                                className="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                    <Icon size={27} />
                                </div>

                                <div>
                                    <p className="text-3xl font-black text-slate-900">
                                        {item.value}
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-slate-500">
                                        {item.label}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* FEATURED NEWS */}
            <section className="px-6 pb-24 pt-8 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Sparkles size={17} />
                            Berita Unggulan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Informasi Pilihan dari MTs NW Al Ikhlas
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Berita terbaru mengenai pembelajaran, prestasi, dan
                            aktivitas peserta didik.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 lg:grid-cols-2">
                        {featuredNews.map((news) => (
                            <article
                                key={news.id}
                                className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={news.image}
                                        alt={news.title}
                                        className="h-80 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 h-40 bg-linear-to-t from-slate-950/80 to-transparent" />

                                    <span className="absolute left-5 top-5 rounded-full bg-green-700 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                                        {news.category}
                                    </span>

                                    <div className="absolute inset-x-0 bottom-0 p-7">
                                        <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-200">
                                            <span className="flex items-center gap-2">
                                                <CalendarDays size={15} />
                                                {news.date}
                                            </span>

                                            <span className="flex items-center gap-2">
                                                <Clock3 size={15} />
                                                {news.readTime}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-2xl font-black text-white">
                                            {news.title}
                                        </h3>
                                    </div>
                                </div>

                                <div className="p-7">
                                    <p className="leading-8 text-slate-600">
                                        {news.excerpt}
                                    </p>

                                    <Link
                                        to={`/unit/ra/berita/${news.slug}`}
                                        className="mt-6 inline-flex items-center gap-2 font-bold text-green-700"
                                    >
                                        Baca Selengkapnya
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEWS CONTENT */}
            <section
                id="daftar-berita"
                className="scroll-mt-24 bg-white px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="grid gap-12 lg:grid-cols-[1fr_340px]">
                        {/* MAIN NEWS */}
                        <div>
                            <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-end">
                                <div>
                                    <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                                        <Newspaper size={17} />
                                        Daftar Berita
                                    </span>

                                    <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                        Berita Terbaru
                                    </h2>
                                </div>

                                <p className="text-sm font-semibold text-slate-500">
                                    Menampilkan {filteredNews.length} berita
                                </p>
                            </div>

                            {/* SEARCH */}
                            <div className="mt-9 relative">
                                <Search
                                    size={21}
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                />

                                <input
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(event.target.value)
                                    }
                                    placeholder="Cari berita, kegiatan, atau pengumuman..."
                                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-4 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            {/* CATEGORY FILTER */}
                            <div className="mt-6 flex gap-3 overflow-x-auto pb-3">
                                {categories.map((category) => {
                                    const Icon =
                                        getCategoryIcon(category);

                                    const isActive =
                                        activeCategory === category;

                                    return (
                                        <button
                                            key={category}
                                            type="button"
                                            onClick={() =>
                                                setActiveCategory(
                                                    category,
                                                )
                                            }
                                            className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${isActive
                                                ? "border-green-700 bg-green-700 text-white shadow-lg"
                                                : "border-slate-200 bg-white text-slate-600 hover:border-green-300 hover:text-green-700"
                                                }`}
                                        >
                                            <Icon size={17} />
                                            {category}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* NEWS GRID */}
                            <div className="mt-10 grid gap-7 md:grid-cols-2">
                                {filteredNews.map((news) => (
                                    <article
                                        key={news.id}
                                        className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                    >
                                        <div className="relative overflow-hidden">
                                            <img
                                                src={news.image}
                                                alt={news.title}
                                                className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                                            />

                                            <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1.5 text-xs font-bold text-green-700 shadow-lg backdrop-blur-sm">
                                                {news.category}
                                            </span>
                                        </div>

                                        <div className="flex flex-1 flex-col p-6">
                                            <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-500">
                                                <span className="flex items-center gap-2">
                                                    <CalendarDays
                                                        size={15}
                                                    />
                                                    {news.date}
                                                </span>

                                                <span className="flex items-center gap-2">
                                                    <Clock3 size={15} />
                                                    {news.readTime}
                                                </span>
                                            </div>

                                            <h3 className="mt-4 text-xl font-black leading-snug text-slate-900">
                                                {news.title}
                                            </h3>

                                            <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                                                {news.excerpt}
                                            </p>

                                            <div className="mt-auto pt-6">
                                                <Link
                                                    to={`/unit/mts/berita/${news.slug}`}
                                                    className="inline-flex items-center gap-2 text-sm font-bold text-green-700"
                                                >
                                                    Baca Selengkapnya
                                                    <ArrowRight
                                                        size={16}
                                                    />
                                                </Link>
                                            </div>
                                        </div>
                                    </article>
                                ))}
                            </div>

                            {filteredNews.length === 0 && (
                                <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-slate-50 p-12 text-center">
                                    <Search
                                        size={44}
                                        className="mx-auto text-slate-300"
                                    />

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        Berita Tidak Ditemukan
                                    </h3>

                                    <p className="mt-2 text-slate-500">
                                        Coba gunakan kata kunci atau kategori
                                        lainnya.
                                    </p>
                                </div>
                            )}
                        </div>

                        {/* SIDEBAR */}
                        <aside className="space-y-7">
                            {/* ANNOUNCEMENT */}
                            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                                        <Bell size={21} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold text-amber-700">
                                            Informasi Penting
                                        </p>

                                        <h3 className="text-xl font-black text-slate-900">
                                            Pengumuman
                                        </h3>
                                    </div>
                                </div>

                                <div className="mt-6 space-y-4">
                                    {announcements.map(
                                        (announcement) => (
                                            <article
                                                key={announcement.id}
                                                className={`rounded-2xl border p-4 ${announcement.important
                                                    ? "border-amber-200 bg-amber-50"
                                                    : "border-slate-200 bg-white"
                                                    }`}
                                            >
                                                <div className="flex items-start justify-between gap-3">
                                                    <h4 className="font-black leading-6 text-slate-900">
                                                        {
                                                            announcement.title
                                                        }
                                                    </h4>

                                                    {announcement.important && (
                                                        <span className="shrink-0 rounded-full bg-amber-200 px-2.5 py-1 text-[10px] font-black uppercase text-amber-800">
                                                            Penting
                                                        </span>
                                                    )}
                                                </div>

                                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                                    {
                                                        announcement.description
                                                    }
                                                </p>

                                                <p className="mt-3 text-xs font-semibold text-slate-400">
                                                    {announcement.date}
                                                </p>
                                            </article>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* POPULAR NEWS */}
                            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                        <Sparkles size={21} />
                                    </div>

                                    <h3 className="text-xl font-black text-slate-900">
                                        Berita Populer
                                    </h3>
                                </div>

                                <div className="mt-6 divide-y divide-slate-100">
                                    {popularNews.map(
                                        (news, index) => (
                                            <Link
                                                key={news.id}
                                                to={`/unit/mts/berita/${news.slug}`}
                                                className="group flex gap-4 py-5 first:pt-0 last:pb-0"
                                            >
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-100 text-sm font-black text-green-700">
                                                    {index + 1}
                                                </div>

                                                <div>
                                                    <h4 className="line-clamp-2 text-sm font-black leading-6 text-slate-900 transition group-hover:text-green-700">
                                                        {news.title}
                                                    </h4>

                                                    <p className="mt-2 text-xs text-slate-500">
                                                        {news.date}
                                                    </p>
                                                </div>
                                            </Link>
                                        ),
                                    )}
                                </div>
                            </div>

                            {/* PHOTO LINK */}
                            <div className="relative overflow-hidden rounded-3xl">
                                <img
                                    src="/images/unit/mts/news/sidebar-gallery.jpg"
                                    alt="Galeri kegiatan MTs NW Al Ikhlas"
                                    className="h-80 w-full object-cover"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                                    <ImageIcon size={28} />

                                    <h3 className="mt-4 text-2xl font-black">
                                        Galeri Kegiatan
                                    </h3>

                                    <p className="mt-2 text-sm leading-6 text-slate-200">
                                        Lihat dokumentasi pembelajaran dan
                                        kegiatan peserta didik.
                                    </p>

                                    <Link
                                        to="/unit/ra/galeri"
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-emerald-200"
                                    >
                                        Buka Galeri
                                        <ChevronRight size={17} />
                                    </Link>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* AGENDA */}
            <section
                id="agenda"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <CalendarDays size={17} />
                            Agenda Sekolah
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Kegiatan yang Akan Datang
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Jadwal kegiatan peserta didik, guru, dan orang tua
                            MTs NW Al Ikhlas Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2">
                        {agendaItems.map((agenda, index) => (
                            <article
                                key={agenda.id}
                                className="group flex gap-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-green-700 text-white">
                                    <span className="text-xs font-bold uppercase">
                                        Agenda
                                    </span>

                                    <span className="text-xl font-black">
                                        {index + 1}
                                    </span>
                                </div>

                                <div>
                                    <h3 className="text-xl font-black text-slate-900">
                                        {agenda.title}
                                    </h3>

                                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-600">
                                        <span className="flex items-center gap-2">
                                            <CalendarDays
                                                size={17}
                                                className="text-green-700"
                                            />
                                            {agenda.date}
                                        </span>

                                        <span className="flex items-center gap-2">
                                            <Clock3
                                                size={17}
                                                className="text-green-700"
                                            />
                                            {agenda.time}
                                        </span>
                                    </div>

                                    <p className="mt-3 text-sm font-semibold text-green-700">
                                        {agenda.location}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* NEWSLETTER */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Mail size={17} />
                            Berlangganan Informasi
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Dapatkan Berita dan Pengumuman Terbaru
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Masukkan email untuk memperoleh informasi mengenai
                            agenda, pembelajaran, PPDB, prestasi, dan
                            pengumuman sekolah.
                        </p>

                        <div className="mt-8 space-y-4">
                            {[
                                "Informasi kegiatan terbaru",
                                "Agenda sekolah",
                                "Pengumuman PPDB",
                                "Prestasi peserta didik",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="text-emerald-300"
                                    />
                                    <span className="font-semibold">
                                        {item}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="flex items-center bg-white p-8 text-slate-900 sm:p-12 lg:p-16">
                        <div className="w-full">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                <Newspaper size={30} />
                            </div>

                            <h3 className="mt-6 text-2xl font-black">
                                Newsletter MTs NW Al Ikhlas
                            </h3>

                            <p className="mt-3 leading-7 text-slate-600">
                                Informasi akan dikirim melalui email yang Anda
                                daftarkan.
                            </p>

                            {isSubscribed && (
                                <div className="mt-6 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4">
                                    <CheckCircle2
                                        size={22}
                                        className="mt-0.5 shrink-0 text-green-700"
                                    />

                                    <div>
                                        <p className="font-black text-green-800">
                                            Berhasil berlangganan
                                        </p>

                                        <p className="mt-1 text-sm leading-6 text-green-700">
                                            Ini masih berupa simulasi frontend.
                                            Hubungkan formulir ke backend agar
                                            email benar-benar tersimpan.
                                        </p>
                                    </div>
                                </div>
                            )}

                            <form
                                onSubmit={handleSubscribe}
                                className="mt-7"
                            >
                                <label
                                    htmlFor="newsletterEmail"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Alamat Email
                                </label>

                                <div className="mt-2 flex flex-col gap-3 sm:flex-row">
                                    <input
                                        id="newsletterEmail"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(event) => {
                                            setEmail(
                                                event.target.value,
                                            );

                                            if (isSubscribed) {
                                                setIsSubscribed(false);
                                            }
                                        }}
                                        placeholder="nama@email.com"
                                        className="min-w-0 flex-1 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                    />

                                    <button
                                        type="submit"
                                        className="inline-flex items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-3.5 font-black text-white shadow-lg transition hover:bg-green-800"
                                    >
                                        <Send size={18} />
                                        Berlangganan
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-green-800 via-emerald-700 to-green-600 px-7 py-14 text-white shadow-2xl sm:px-12 lg:px-16">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="font-bold text-emerald-200">
                                Informasi MTs NW Al Ikhlas
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Ikuti Perkembangan dan Kegiatan Sekolah
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Temukan informasi mengenai pembelajaran,
                                kegiatan, fasilitas, prestasi, dan penerimaan
                                peserta didik baru.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <Link
                                to="/unit/mts/ppdb"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-green-800 shadow-xl transition hover:bg-emerald-50"
                            >
                                Informasi PPDB
                                <ArrowRight size={19} />
                            </Link>

                            <Link
                                to="/kontak"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}