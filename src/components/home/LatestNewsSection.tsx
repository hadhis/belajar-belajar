import type { LucideIcon } from "lucide-react";
import {
    ArrowRight,
    CalendarDays,
    Clock3,
    Newspaper,
    UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

interface LatestNewsItem {
    id: number;
    title: string;
    excerpt: string;
    category: string;
    date: string;
    author: string;
    readingTime: string;
    image: string;
    href: string;
    icon?: LucideIcon;
}

const latestNews: LatestNewsItem[] = [
    {
        id: 1,
        title: "Pembukaan Penerimaan Peserta Didik Baru Tahun Ajaran 2026/2027",
        excerpt:
            "Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung membuka pendaftaran peserta didik baru untuk seluruh unit pendidikan.",
        category: "PPDB",
        date: "12 Juli 2026",
        author: "Admin Yayasan",
        readingTime: "3 menit",
        image: "/images/berita/berita-1.jpg",
        href: "/berita/pembukaan-ppdb-2026",
    },
    {
        id: 2,
        title: "Santri Al Ikhlas NW Raih Prestasi Tingkat Kabupaten",
        excerpt:
            "Prestasi membanggakan kembali diraih oleh santri dalam ajang kompetisi akademik dan keagamaan tingkat kabupaten.",
        category: "Prestasi",
        date: "8 Juli 2026",
        author: "Tim Humas",
        readingTime: "4 menit",
        image: "/images/berita/berita-2.jpg",
        href: "/berita/prestasi-santri-tingkat-kabupaten",
    },
    {
        id: 3,
        title: "Kegiatan Pembinaan Karakter dan Kepemimpinan Siswa",
        excerpt:
            "Kegiatan pembinaan karakter dilaksanakan untuk membentuk peserta didik yang disiplin, percaya diri, dan bertanggung jawab.",
        category: "Kegiatan",
        date: "4 Juli 2026",
        author: "Tim Pendidikan",
        readingTime: "5 menit",
        image: "/images/berita/berita-3.jpg",
        href: "/berita/pembinaan-karakter-siswa",
    },
];

export default function LatestNewsSection() {
    const [featuredNews, ...otherNews] = latestNews;

    return (
        <section className="relative overflow-hidden bg-white py-20 sm:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-24 top-24 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
                <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-100/50 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            <Newspaper size={17} />
                            Berita Terbaru
                        </span>

                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Informasi Terkini
                            <span className="block text-emerald-700">
                                Yayasan Al Ikhlas NW
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                            Ikuti informasi terbaru tentang kegiatan pendidikan,
                            prestasi, program yayasan, dan perkembangan seluruh
                            unit pendidikan.
                        </p>
                    </div>

                    <Link
                        to="/berita"
                        className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                    >
                        Lihat Semua Berita
                        <ArrowRight
                            size={17}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Konten berita */}
                <div className="mt-12 grid gap-7 lg:grid-cols-5">
                    {/* Berita utama */}
                    <article className="group overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl lg:col-span-3">
                        <Link
                            to={featuredNews.href}
                            className="block"
                            aria-label={featuredNews.title}
                        >
                            <div className="relative h-72 overflow-hidden sm:h-96">
                                <img
                                    src={featuredNews.image}
                                    alt={featuredNews.title}
                                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/30 to-transparent" />

                                <span className="absolute left-5 top-5 rounded-full bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-lg">
                                    {featuredNews.category}
                                </span>

                                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                                    <div className="flex flex-wrap items-center gap-4 text-xs text-white/80 sm:text-sm">
                                        <span className="inline-flex items-center gap-2">
                                            <CalendarDays size={15} />
                                            {featuredNews.date}
                                        </span>

                                        <span className="inline-flex items-center gap-2">
                                            <Clock3 size={15} />
                                            {featuredNews.readingTime}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-2xl font-bold leading-tight sm:text-3xl">
                                        {featuredNews.title}
                                    </h3>

                                    <p className="mt-4 max-w-2xl text-sm leading-7 text-white/80 sm:text-base">
                                        {featuredNews.excerpt}
                                    </p>

                                    <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-lime-300">
                                        Baca selengkapnya
                                        <ArrowRight
                                            size={17}
                                            className="transition-transform duration-300 group-hover:translate-x-1"
                                        />
                                    </div>
                                </div>
                            </div>
                        </Link>
                    </article>

                    {/* Berita samping */}
                    <div className="grid gap-6 lg:col-span-2">
                        {otherNews.map((news) => (
                            <article
                                key={news.id}
                                className="group overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                            >
                                <Link
                                    to={news.href}
                                    className="grid h-full sm:grid-cols-[180px_1fr] lg:grid-cols-1 xl:grid-cols-[170px_1fr]"
                                >
                                    <div className="relative h-52 overflow-hidden sm:h-full lg:h-52 xl:h-full">
                                        <img
                                            src={news.image}
                                            alt={news.title}
                                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-700 shadow">
                                            {news.category}
                                        </span>
                                    </div>

                                    <div className="flex flex-col p-6">
                                        <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500">
                                            <span className="inline-flex items-center gap-1.5">
                                                <CalendarDays size={14} />
                                                {news.date}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock3 size={14} />
                                                {news.readingTime}
                                            </span>
                                        </div>

                                        <h3 className="mt-4 text-lg font-bold leading-7 text-slate-900 transition group-hover:text-emerald-700">
                                            {news.title}
                                        </h3>

                                        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
                                            {news.excerpt}
                                        </p>

                                        <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                                            <span className="inline-flex items-center gap-2 text-xs font-medium text-slate-500">
                                                <UserRound size={14} />
                                                {news.author}
                                            </span>

                                            <span className="inline-flex items-center gap-1 text-sm font-semibold text-emerald-700">
                                                Baca
                                                <ArrowRight
                                                    size={15}
                                                    className="transition-transform group-hover:translate-x-1"
                                                />
                                            </span>
                                        </div>
                                    </div>
                                </Link>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}