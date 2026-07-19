
import {
    ArrowRight,
    CalendarDays,
    Mail,
    Search,
    TrendingUp,
} from "lucide-react";
import { useMemo, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import type { NewsItem } from "../../types/newsTypes";

interface NewsSidebarProps {
    news: NewsItem[];
    onSearch?: (keyword: string) => void;
}

export default function NewsSidebar({
    news,
    onSearch,
}: NewsSidebarProps) {
    const [keyword, setKeyword] = useState("");
    const [email, setEmail] = useState("");

    const popularNews = useMemo(() => {
        return [...news]
            .sort((a, b) => (b.views ?? 0) - (a.views ?? 0))
            .slice(0, 4);
    }, [news]);

    const handleSearch = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        const cleanKeyword = keyword.trim();

        if (!cleanKeyword) return;

        onSearch?.(cleanKeyword);
    };

    const handleSubscribe = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!email.trim()) return;

        console.log("Email pelanggan:", email);

        setEmail("");
    };

    return (
        <aside className="space-y-6 lg:sticky lg:top-24 lg:self-start">
            {/* Pencarian */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
                        Pencarian
                    </p>

                    <h2 className="mt-2 text-xl font-bold text-slate-900">
                        Cari Berita
                    </h2>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Temukan berita berdasarkan judul atau kata kunci.
                    </p>
                </div>

                <form onSubmit={handleSearch}>
                    <label htmlFor="news-search" className="sr-only">
                        Cari berita
                    </label>

                    <div className="relative">
                        <Search
                            size={19}
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                        />

                        <input
                            id="news-search"
                            type="search"
                            value={keyword}
                            onChange={(event) =>
                                setKeyword(event.target.value)
                            }
                            placeholder="Masukkan kata kunci..."
                            className="w-full rounded-2xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3.5 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                    >
                        Cari Berita
                        <ArrowRight size={18} />
                    </button>
                </form>
            </section>

            {/* Berita populer */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-6 flex items-center justify-between gap-4">
                    <div>
                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
                            Terpopuler
                        </p>

                        <h2 className="mt-2 text-xl font-bold text-slate-900">
                            Berita Banyak Dibaca
                        </h2>
                    </div>

                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
                        <TrendingUp size={21} />
                    </span>
                </div>

                {popularNews.length > 0 ? (
                    <div className="space-y-5">
                        {popularNews.map((item, index) => (
                            <article
                                key={item.id}
                                className="group flex gap-4 border-b border-slate-100 pb-5 last:border-b-0 last:pb-0"
                            >
                                <Link
                                    to={`/berita/${item.slug}`}
                                    className="relative h-20 w-24 shrink-0 overflow-hidden rounded-2xl bg-slate-100"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-600 text-xs font-bold text-white shadow">
                                        {index + 1}
                                    </span>
                                </Link>

                                <div className="min-w-0 flex-1">
                                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-emerald-700">
                                        {item.category}
                                    </span>

                                    <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-800 transition group-hover:text-emerald-700">
                                        <Link to={`/berita/${item.slug}`}>
                                            {item.title}
                                        </Link>
                                    </h3>

                                    <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                                        <CalendarDays
                                            size={14}
                                            className="text-emerald-600"
                                        />

                                        <span>{item.publishedAt}</span>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-4 py-8 text-center">
                        <p className="text-sm font-medium text-slate-600">
                            Belum ada berita populer.
                        </p>
                    </div>
                )}
            </section>

            {/* Kategori cepat */}
            <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
                <div className="mb-5">
                    <p className="text-sm font-semibold uppercase tracking-[0.18em] text-emerald-600">
                        Kategori
                    </p>

                    <h2 className="mt-2 text-xl font-bold text-slate-900">
                        Pilihan Berita
                    </h2>
                </div>

                <div className="space-y-2">
                    {[
                        {
                            label: "Berita Yayasan",
                            value: "yayasan",
                        },
                        {
                            label: "Pendidikan",
                            value: "pendidikan",
                        },
                        {
                            label: "Prestasi",
                            value: "prestasi",
                        },
                        {
                            label: "Kegiatan",
                            value: "kegiatan",
                        },
                        {
                            label: "Pengumuman",
                            value: "pengumuman",
                        },
                        {
                            label: "PPDB",
                            value: "ppdb",
                        },
                    ].map((category) => {
                        const total = news.filter(
                            (item) =>
                                item.category === category.value,
                        ).length;

                        return (
                            <Link
                                key={category.value}
                                to={`/berita?kategori=${category.value}`}
                                className="group flex items-center justify-between rounded-2xl border border-transparent bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700 transition hover:border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                            >
                                <span>{category.label}</span>

                                <span className="flex min-w-8 items-center justify-center rounded-full bg-white px-2 py-1 text-xs font-semibold text-slate-500 shadow-sm transition group-hover:text-emerald-700">
                                    {total}
                                </span>
                            </Link>
                        );
                    })}
                </div>
            </section>

            {/* Berlangganan */}
            <section className="relative overflow-hidden rounded-3xl bg-linear-to-br from-emerald-800 via-green-700 to-emerald-600 p-5 text-white shadow-lg sm:p-6">
                <div className="absolute -right-14 -top-14 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
                <div className="absolute -bottom-16 -left-12 h-40 w-40 rounded-full bg-lime-300/10 blur-2xl" />

                <div className="relative">
                    <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/15 backdrop-blur">
                        <Mail size={22} />
                    </span>

                    <h2 className="mt-5 text-2xl font-bold">
                        Dapatkan Informasi Terbaru
                    </h2>

                    <p className="mt-3 text-sm leading-6 text-emerald-100">
                        Berlangganan untuk mendapatkan berita, agenda,
                        pengumuman, dan informasi penting yayasan.
                    </p>

                    <form
                        onSubmit={handleSubscribe}
                        className="mt-6 space-y-3"
                    >
                        <label
                            htmlFor="subscriber-email"
                            className="sr-only"
                        >
                            Alamat email
                        </label>

                        <input
                            id="subscriber-email"
                            type="email"
                            value={email}
                            onChange={(event) =>
                                setEmail(event.target.value)
                            }
                            placeholder="Masukkan alamat email"
                            required
                            className="w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-3.5 text-sm text-white outline-none backdrop-blur placeholder:text-emerald-100/70 focus:border-white/50 focus:ring-4 focus:ring-white/10"
                        />

                        <button
                            type="submit"
                            className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 py-3.5 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50"
                        >
                            Berlangganan
                            <ArrowRight size={18} />
                        </button>
                    </form>

                    <p className="mt-3 text-xs leading-5 text-emerald-100/80">
                        Kami tidak akan mengirimkan pesan yang mengganggu.
                    </p>
                </div>
            </section>
        </aside>
    );
}