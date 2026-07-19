const news = [
    {
        title: "Prestasi Santri di Ajang MTQ Nasional 2026",
        date: "12 Juni 2026",
        image: "/images/news/news-1.jpg",
    },
    {
        title: "Kegiatan Haflah Akhirussanah Tahun 2026",
        date: "20 Juni 2026",
        image: "/images/news/news-2.jpg",
    },
    {
        title: "Workshop Guru dan Ustadz Penguatan Kurikulum",
        date: "28 Juni 2026",
        image: "/images/news/news-3.jpg",
    },
];

export default function LatestNewsSection() {
    return (
        <div className="rounded-3xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-black text-emerald-800">
                Berita Terbaru
            </h2>

            <div className="space-y-5">
                {news.map((item) => (
                    <div key={item.title} className="flex gap-4">
                        <img
                            src={item.image}
                            alt={item.title}
                            className="h-20 w-24 shrink-0 rounded-2xl object-cover"
                        />

                        <div>
                            <h3 className="line-clamp-2 font-bold leading-6 text-slate-900">
                                {item.title}
                            </h3>

                            <p className="mt-1 text-sm text-slate-500">
                                {item.date}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            <button className="mt-6 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white">
                Lihat Semua Berita
            </button>
        </div>
    );
}