
import {
    ArrowRight,
    CalendarDays,
    Eye,
    Flame,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { NewsItem } from "../../types/newsTypes";

interface PopularNewsProps {
    news: NewsItem[];
    limit?: number;
    title?: string;
    showHeaderLink?: boolean;
    className?: string;
}

export default function PopularNews({
    news,
    limit = 5,
    title = "Berita Banyak Dibaca",
    showHeaderLink = true,
    className = "",
}: PopularNewsProps) {
    const popularNews = [...news]
        .sort((firstNews, secondNews) => {
            return (secondNews.views ?? 0) - (firstNews.views ?? 0);
        })
        .slice(0, limit);

    return (
        <section
            className={`
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-sm
                ${className}
            `}
        >
            {/* Header */}
            <div className="border-b border-slate-100 px-5 py-5 sm:px-6">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-orange-600">
                            <Flame size={22} />
                        </span>

                        <div className="min-w-0">
                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-600">
                                Terpopuler
                            </p>

                            <h2 className="mt-1 truncate text-xl font-bold text-slate-900">
                                {title}
                            </h2>
                        </div>
                    </div>

                    {showHeaderLink && (
                        <Link
                            to="/berita?urutkan=terpopuler"
                            className="hidden shrink-0 items-center gap-1.5 text-sm font-semibold text-emerald-700 transition hover:text-emerald-800 sm:inline-flex"
                        >
                            Lihat Semua
                            <ArrowRight size={17} />
                        </Link>
                    )}
                </div>
            </div>

            {/* Daftar berita populer */}
            {popularNews.length > 0 ? (
                <div className="divide-y divide-slate-100 px-5 sm:px-6">
                    {popularNews.map((item, index) => (
                        <article
                            key={item.id}
                            className="group py-5 first:pt-6 last:pb-6"
                        >
                            <div className="flex gap-4">
                                {/* Gambar */}
                                <Link
                                    to={`/berita/${item.slug}`}
                                    aria-label={`Baca berita ${item.title}`}
                                    className="relative h-24 w-28 shrink-0 overflow-hidden rounded-2xl bg-slate-100 sm:h-26 sm:w-32"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        loading="lazy"
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/35 to-transparent" />

                                    {/* Nomor urutan */}
                                    <span
                                        className={`
                                            absolute
                                            left-2
                                            top-2
                                            flex
                                            h-8
                                            w-8
                                            items-center
                                            justify-center
                                            rounded-xl
                                            text-xs
                                            font-bold
                                            text-white
                                            shadow-md
                                            ${index === 0
                                                ? "bg-orange-500"
                                                : "bg-emerald-600"
                                            }
                                        `}
                                    >
                                        {index + 1}
                                    </span>
                                </Link>

                                {/* Informasi */}
                                <div className="min-w-0 flex-1">
                                    <span className="inline-flex rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold capitalize text-emerald-700">
                                        {item.category}
                                    </span>

                                    <h3 className="mt-2 line-clamp-2 text-sm font-bold leading-5 text-slate-800 transition-colors group-hover:text-emerald-700 sm:text-base sm:leading-6">
                                        <Link to={`/berita/${item.slug}`}>
                                            {item.title}
                                        </Link>
                                    </h3>

                                    <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate-500">
                                        <div className="flex items-center gap-1.5">
                                            <CalendarDays
                                                size={14}
                                                className="text-emerald-600"
                                            />

                                            <span>{item.publishedAt}</span>
                                        </div>

                                        {typeof item.views === "number" && (
                                            <div className="flex items-center gap-1.5">
                                                <Eye
                                                    size={14}
                                                    className="text-emerald-600"
                                                />

                                                <span>
                                                    {item.views.toLocaleString(
                                                        "id-ID",
                                                    )}{" "}
                                                    kali dilihat
                                                </span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            ) : (
                <div className="px-5 py-12 text-center sm:px-6">
                    <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
                        <Flame size={25} />
                    </span>

                    <h3 className="mt-4 text-base font-semibold text-slate-700">
                        Belum Ada Berita Populer
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-slate-500">
                        Berita populer akan ditampilkan berdasarkan jumlah
                        pembaca terbanyak.
                    </p>
                </div>
            )}

            {/* Tautan mobile */}
            {showHeaderLink && popularNews.length > 0 && (
                <div className="border-t border-slate-100 p-5 sm:hidden">
                    <Link
                        to="/berita?urutkan=terpopuler"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-600 hover:text-white"
                    >
                        Lihat Semua Berita Populer
                        <ArrowRight size={17} />
                    </Link>
                </div>
            )}
        </section>
    );
}