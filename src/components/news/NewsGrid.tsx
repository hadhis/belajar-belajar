import NewsCard from "./NewsCard";
import type { NewsItem } from "../../types/newsTypes";

interface NewsGridProps {
    news: NewsItem[];
}

export default function NewsGrid({ news }: NewsGridProps) {
    if (news.length === 0) {
        return (
            <div className="flex h-80 items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-slate-50">
                <div className="text-center">
                    <h3 className="text-xl font-semibold text-slate-700">
                        Berita Tidak Ditemukan
                    </h3>

                    <p className="mt-2 text-slate-500">
                        Tidak ada berita pada kategori ini.
                    </p>
                </div>
            </div>
        );
    }

    return (
        <section id="berita" className="py-12">
            <div className="mx-auto max-w-7xl">

                {/* Header */}
                <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">

                    <div>
                        <span className="inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-semibold text-emerald-700">
                            Berita Terbaru
                        </span>

                        <h2 className="mt-4 text-3xl font-bold text-slate-900">
                            Informasi Terbaru Yayasan
                        </h2>

                        <p className="mt-3 max-w-2xl text-slate-600">
                            Ikuti perkembangan terbaru mengenai kegiatan
                            yayasan, prestasi siswa, pengumuman,
                            agenda, serta berbagai informasi dari
                            seluruh unit pendidikan.
                        </p>
                    </div>

                    <div className="rounded-2xl border bg-white px-5 py-3 shadow-sm">
                        <p className="text-sm text-slate-500">
                            Total Berita
                        </p>

                        <h3 className="text-2xl font-bold text-emerald-600">
                            {news.length}
                        </h3>
                    </div>

                </div>

                {/* Grid */}
                <div className="grid gap-8 sm:grid-cols-2 xl:grid-cols-3">
                    {news.map((item) => (
                        <NewsCard
                            key={item.id}
                            news={item}
                        />
                    ))}
                </div>

            </div>
        </section>
    );
}