
import {
    ArrowRight,
    BookOpen,
    Camera,
    GraduationCap,
    PlayCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function GalleryCTA() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-emerald-900 to-green-700 py-20 text-white">
            {/* Background */}
            <div className="absolute -top-32 -left-24 h-72 w-72 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6">
                <div className="overflow-hidden rounded-[32px] border border-white/10 bg-white/10 backdrop-blur-xl">
                    <div className="grid items-center gap-10 p-8 lg:grid-cols-2 lg:p-14">
                        {/* Kiri */}
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur">
                                <Camera size={18} />

                                Dokumentasi Yayasan
                            </span>

                            <h2 className="mt-6 text-4xl font-black leading-tight lg:text-5xl">
                                Setiap Momen adalah
                                <span className="block text-lime-300">
                                    Bagian dari Perjalanan Pendidikan
                                </span>
                            </h2>

                            <p className="mt-6 max-w-xl text-lg leading-8 text-emerald-100">
                                Saksikan berbagai kegiatan pendidikan,
                                keagamaan, prestasi, serta aktivitas santri
                                melalui galeri dokumentasi Yayasan Pondok
                                Pesantren Al Ikhlas Nahdlatul Wathan Bagik
                                Payung.
                            </p>

                            <div className="mt-10 flex flex-wrap gap-4">
                                <Link
                                    to="/berita"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-800 shadow-lg transition hover:-translate-y-1 hover:shadow-xl"
                                >
                                    <BookOpen size={20} />

                                    Berita Terbaru

                                    <ArrowRight size={18} />
                                </Link>

                                <Link
                                    to="/ppdb"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10"
                                >
                                    <GraduationCap size={20} />

                                    PPDB Online
                                </Link>
                            </div>
                        </div>

                        {/* Kanan */}
                        <div className="grid grid-cols-2 gap-5">
                            {/* Card 1 */}
                            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
                                <Camera
                                    size={38}
                                    className="text-lime-300"
                                />

                                <h3 className="mt-5 text-3xl font-black">
                                    500+
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-emerald-100">
                                    Dokumentasi foto kegiatan yayasan,
                                    pendidikan, dan keagamaan.
                                </p>
                            </div>

                            {/* Card 2 */}
                            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
                                <PlayCircle
                                    size={38}
                                    className="text-lime-300"
                                />

                                <h3 className="mt-5 text-3xl font-black">
                                    40+
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-emerald-100">
                                    Video dokumentasi berbagai kegiatan
                                    santri dan yayasan.
                                </p>
                            </div>

                            {/* Card 3 */}
                            <div className="rounded-3xl bg-white/10 p-6 backdrop-blur">
                                <GraduationCap
                                    size={38}
                                    className="text-lime-300"
                                />

                                <h3 className="mt-5 text-3xl font-black">
                                    6
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-emerald-100">
                                    Unit pendidikan aktif dari RA hingga
                                    SMK di bawah naungan yayasan.
                                </p>
                            </div>

                            {/* Card 4 */}
                            <div className="rounded-3xl border border-lime-300/30 bg-lime-400/10 p-6 backdrop-blur">
                                <h3 className="text-xl font-bold">
                                    Ingin melihat lebih banyak kegiatan?
                                </h3>

                                <p className="mt-3 text-sm leading-6 text-emerald-100">
                                    Ikuti berita terbaru dan dokumentasi
                                    kegiatan yayasan secara berkala.
                                </p>

                                <Link
                                    to="/berita"
                                    className="mt-6 inline-flex items-center gap-2 font-semibold text-lime-300 transition hover:gap-3"
                                >
                                    Jelajahi Berita

                                    <ArrowRight size={18} />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Footer CTA */}
                    <div className="border-t border-white/10 bg-black/10 px-8 py-5 lg:px-14">
                        <div className="flex flex-col items-center justify-between gap-4 lg:flex-row">
                            <p className="text-sm text-emerald-100">
                                "Mendidik Generasi Berilmu, Berakhlak,
                                dan Berdaya Saing."
                            </p>

                            <Link
                                to="/kontak"
                                className="inline-flex items-center gap-2 rounded-full bg-lime-300 px-6 py-3 font-bold text-green-900 transition hover:bg-lime-200"
                            >
                                Hubungi Kami

                                <ArrowRight size={18} />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}