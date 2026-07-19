import {
    CalendarDays,
    ArrowRight,
    Newspaper,
    User,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function NewsHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-900 via-green-800 to-emerald-700 text-white">

            {/* Background Decoration */}
            <div className="absolute -top-28 -left-28 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -bottom-28 -right-28 h-72 w-72 rounded-full bg-lime-300/20 blur-3xl" />

            {/* Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div
                    className="h-full w-full"
                    style={{
                        backgroundImage:
                            "radial-gradient(rgba(255,255,255,.4) 1px, transparent 1px)",
                        backgroundSize: "26px 26px",
                    }}
                />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 py-24 lg:px-8">

                <div className="grid items-center gap-14 lg:grid-cols-2">

                    {/* Left */}
                    <div>

                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2 text-sm backdrop-blur-md">
                            <Newspaper size={18} />
                            Portal Berita Yayasan
                        </span>

                        <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">
                            Berita &
                            <span className="block text-yellow-300">
                                Informasi Terbaru
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-100">
                            Ikuti perkembangan terbaru mengenai kegiatan
                            yayasan, prestasi siswa, agenda pendidikan,
                            pengumuman resmi, hingga berbagai informasi penting
                            dari seluruh unit pendidikan Yayasan Pondok
                            Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">

                            <Link
                                to="#berita"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-700 shadow-lg transition hover:scale-105 hover:bg-green-50"
                            >
                                Lihat Berita
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/galeri"
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/20"
                            >
                                Galeri Kegiatan
                            </Link>

                        </div>

                        {/* Statistik */}
                        <div className="mt-12 grid grid-cols-3 gap-6">

                            <div>
                                <h3 className="text-3xl font-bold">250+</h3>
                                <p className="text-sm text-green-100">
                                    Berita Dipublikasikan
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">18</h3>
                                <p className="text-sm text-green-100">
                                    Kategori Berita
                                </p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">6</h3>
                                <p className="text-sm text-green-100">
                                    Unit Pendidikan
                                </p>
                            </div>

                        </div>

                    </div>

                    {/* Right */}
                    <div className="relative">

                        <img
                            src="/images/berita/hero-news.jpg"
                            alt="Berita Yayasan"
                            className="h-[520px] w-full rounded-3xl object-cover shadow-2xl"
                        />

                        {/* Overlay */}
                        <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                        {/* Card */}
                        <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-xl">

                            <span className="inline-flex rounded-full bg-yellow-400 px-4 py-1 text-sm font-semibold text-black">
                                Berita Utama
                            </span>

                            <h2 className="mt-4 text-2xl font-bold leading-snug">
                                Pelepasan Siswa Kelas XII Tahun Ajaran
                                2026/2027 Berlangsung Khidmat dan Meriah
                            </h2>

                            <div className="mt-5 flex flex-wrap items-center gap-6 text-sm text-gray-200">

                                <div className="flex items-center gap-2">
                                    <CalendarDays size={18} />
                                    14 Juli 2026
                                </div>

                                <div className="flex items-center gap-2">
                                    <User size={18} />
                                    Admin Yayasan
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}