import { Calendar, ArrowRight } from "lucide-react";

const news = [
    {
        id: 1,
        title: "Penamatan Santri dan Siswa Tahun Ajaran 2025/2026",
        date: "15 Juni 2026",
        image: "src/assets/images/walisantri.jpeg",
        description:
            "Kegiatan penamatan berlangsung meriah dengan dihadiri oleh wali santri dan tokoh masyarakat.",
    },
    {
        id: 2,
        title: "Prestasi Siswa pada Lomba Tingkat Provinsi",
        date: "10 Juni 2026",
        image: "src/assets/images/lomba.jpg",
        description:
            "Siswa berhasil meraih juara pada berbagai cabang lomba akademik dan non akademik.",
    },
    {
        id: 3,
        title: "Pembukaan Penerimaan Peserta Didik Baru",
        date: "01 Juni 2026",
        image: "/images/berita3.jpg",
        description:
            "PPDB Tahun Pelajaran 2026/2027 resmi dibuka untuk seluruh jenjang pendidikan.",
    },
];

export default function News() {
    return (
        <section className="bg-gradient-to-b from-green-50 to-white py-20">
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                        Informasi Terbaru
                    </span>

                    <h2 className="mt-4 text-4xl font-bold text-green-800">
                        Berita & Kegiatan
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Ikuti berbagai informasi, kegiatan, prestasi, dan pengumuman
                        terbaru dari yayasan kami.
                    </p>
                </div>

                {/* News Grid */}
                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {news.map((item) => (
                        <article
                            key={item.id}
                            className="group overflow-hidden rounded-3xl bg-white shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                        >
                            {/* Image */}
                            <div className="overflow-hidden">
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                <div className="mb-3 flex items-center gap-2 text-sm text-green-700">
                                    <Calendar size={16} />
                                    {item.date}
                                </div>

                                <h3 className="line-clamp-2 text-xl font-bold text-green-800">
                                    {item.title}
                                </h3>

                                <p className="mt-4 line-clamp-3 text-gray-600">
                                    {item.description}
                                </p>

                                <button className="mt-6 flex items-center gap-2 font-semibold text-green-700 transition hover:text-green-900">
                                    Baca Selengkapnya
                                    <ArrowRight size={18} />
                                </button>
                            </div>
                        </article>
                    ))}
                </div>

                {/* Button */}
                <div className="mt-12 text-center">
                    <button className="rounded-2xl bg-green-700 px-8 py-4 font-semibold text-white transition hover:bg-green-800">
                        Lihat Semua Berita
                    </button>
                </div>
            </div>
        </section>
    );
}