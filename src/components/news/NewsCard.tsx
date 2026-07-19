import {
    ArrowUpRight,
    CalendarDays,
    Clock3,
    Eye,
    UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { NewsItem } from "../../types/newsTypes";

interface NewsCardProps {
    news: NewsItem;
}

export default function NewsCard({ news }: NewsCardProps) {
    const {
        title,
        slug,
        excerpt,
        image,
        category,
        author,
        publishedAt,
        readingTime,
        views,
    } = news;

    return (
        <article className="group flex h-full flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-900/10">
            {/* Gambar berita */}
            <Link
                to={`/berita/${slug}`}
                className="relative block overflow-hidden"
                aria-label={`Baca berita ${title}`}
            >
                <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                        src={image}
                        alt={title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                </div>

                {/* Lapisan gelap */}
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/40 via-transparent to-transparent opacity-70" />

                {/* Kategori */}
                <span className="absolute left-4 top-4 rounded-full bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white shadow-lg">
                    {category}
                </span>

                {/* Tombol panah */}
                <span className="absolute right-4 top-4 flex h-10 w-10 translate-y-2 items-center justify-center rounded-full bg-white text-emerald-700 opacity-0 shadow-lg transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                    <ArrowUpRight size={19} />
                </span>
            </Link>

            {/* Konten */}
            <div className="flex flex-1 flex-col p-5 sm:p-6">
                {/* Tanggal dan waktu baca */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-slate-500">
                    <div className="flex items-center gap-1.5">
                        <CalendarDays
                            size={15}
                            className="text-emerald-600"
                        />

                        <span>{publishedAt}</span>
                    </div>

                    {readingTime && (
                        <div className="flex items-center gap-1.5">
                            <Clock3
                                size={15}
                                className="text-emerald-600"
                            />

                            <span>{readingTime} menit baca</span>
                        </div>
                    )}
                </div>

                {/* Judul */}
                <h3 className="mt-4 text-xl font-bold leading-snug text-slate-900 transition-colors group-hover:text-emerald-700">
                    <Link to={`/berita/${slug}`}>
                        <span className="line-clamp-2">{title}</span>
                    </Link>
                </h3>

                {/* Ringkasan */}
                <p className="mt-3 line-clamp-3 text-sm leading-6 text-slate-600">
                    {excerpt}
                </p>

                {/* Footer kartu */}
                <div className="mt-auto pt-6">
                    <div className="border-t border-slate-100 pt-4">
                        <div className="flex items-center justify-between gap-4">
                            {/* Penulis */}
                            <div className="flex min-w-0 items-center gap-2">
                                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-emerald-700">
                                    <UserRound size={17} />
                                </span>

                                <div className="min-w-0">
                                    <p className="text-xs text-slate-500">
                                        Penulis
                                    </p>

                                    <p className="truncate text-sm font-semibold text-slate-700">
                                        {author}
                                    </p>
                                </div>
                            </div>

                            {/* Jumlah dilihat */}
                            {typeof views === "number" && (
                                <div className="flex shrink-0 items-center gap-1.5 text-sm text-slate-500">
                                    <Eye
                                        size={17}
                                        className="text-emerald-600"
                                    />

                                    <span>{views.toLocaleString("id-ID")}</span>
                                </div>
                            )}
                        </div>

                        {/* Tombol baca */}
                        <Link
                            to={`/berita/${slug}`}
                            className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-600 hover:text-white"
                        >
                            Baca Selengkapnya
                            <ArrowUpRight size={17} />
                        </Link>
                    </div>
                </div>
            </div>
        </article>
    );
}