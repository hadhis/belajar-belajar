import {
    Camera,
    Image,
    PlayCircle,
    ArrowRight,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function GalleryHero() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-950 via-emerald-900 to-green-700 text-white">

            {/* Background Blur */}
            <div className="absolute -top-40 -left-32 h-96 w-96 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20">

                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* ================= LEFT ================= */}

                    <div>

                        {/* Breadcrumb */}

                        <div className="mb-6 flex items-center gap-2 text-sm text-emerald-100">

                            <Link
                                to="/"
                                className="hover:text-white"
                            >
                                Beranda
                            </Link>

                            <span>/</span>

                            <span className="font-semibold text-white">
                                Galeri
                            </span>

                        </div>

                        {/* Badge */}

                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 backdrop-blur">

                            <Camera size={18} />

                            Dokumentasi Yayasan

                        </div>

                        {/* Title */}

                        <h1 className="mt-6 text-4xl font-black leading-tight md:text-5xl lg:text-6xl">

                            Galeri

                            <span className="block text-lime-300">
                                Kegiatan Yayasan
                            </span>

                        </h1>

                        {/* Description */}

                        <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100">

                            Dokumentasi berbagai kegiatan pendidikan,
                            keagamaan, prestasi, serta aktivitas santri
                            di lingkungan Yayasan Pondok Pesantren
                            Al Ikhlas Nahdlatul Wathan Bagik Payung.

                        </p>

                        {/* Buttons */}

                        <div className="mt-10 flex flex-wrap gap-4">

                            <Link
                                to="/berita"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-green-800 shadow-lg transition hover:scale-105"
                            >
                                Lihat Berita

                                <ArrowRight size={18} />

                            </Link>

                            <button
                                className="inline-flex items-center gap-2 rounded-xl border border-white/30 px-6 py-3 font-semibold backdrop-blur transition hover:bg-white/10"
                            >
                                <PlayCircle size={20} />

                                Video Profil

                            </button>

                        </div>

                        {/* Stats */}

                        <div className="mt-12 grid grid-cols-3 gap-5">

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                                <Image
                                    size={28}
                                    className="mb-3 text-lime-300"
                                />

                                <h2 className="text-3xl font-black">
                                    500+
                                </h2>

                                <p className="mt-1 text-sm text-emerald-100">
                                    Foto
                                </p>

                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                                <Camera
                                    size={28}
                                    className="mb-3 text-lime-300"
                                />

                                <h2 className="text-3xl font-black">
                                    80+
                                </h2>

                                <p className="mt-1 text-sm text-emerald-100">
                                    Album
                                </p>

                            </div>

                            <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur">

                                <PlayCircle
                                    size={28}
                                    className="mb-3 text-lime-300"
                                />

                                <h2 className="text-3xl font-black">
                                    40+
                                </h2>

                                <p className="mt-1 text-sm text-emerald-100">
                                    Video
                                </p>

                            </div>

                        </div>

                    </div>

                    {/* ================= RIGHT ================= */}

                    <div className="relative">

                        <div className="grid grid-cols-2 gap-5">

                            <img
                                src="/images/gallery/gallery-1.jpg"
                                alt=""
                                className="h-60 w-full rounded-3xl object-cover shadow-2xl"
                            />

                            <img
                                src="/images/gallery/gallery-2.jpg"
                                alt=""
                                className="mt-10 h-72 w-full rounded-3xl object-cover shadow-2xl"
                            />

                            <img
                                src="/images/gallery/gallery-3.jpg"
                                alt=""
                                className="-mt-4 h-72 w-full rounded-3xl object-cover shadow-2xl"
                            />

                            <img
                                src="/images/gallery/gallery-4.jpg"
                                alt=""
                                className="h-60 w-full rounded-3xl object-cover shadow-2xl"
                            />

                        </div>

                        {/* Floating Card */}

                        <div className="absolute bottom-6 left-6 rounded-2xl border border-white/20 bg-white/10 px-6 py-5 backdrop-blur">

                            <p className="text-sm text-emerald-100">
                                Dokumentasi Terbaru
                            </p>

                            <h3 className="mt-2 text-xl font-bold">
                                Haflah Akhirussanah 2026
                            </h3>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
}