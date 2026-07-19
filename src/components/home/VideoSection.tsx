import { useState } from "react";
import {
    ArrowRight,
    CheckCircle2,
    Play,
    X,
} from "lucide-react";
import { Link } from "react-router-dom";

const highlights = [
    "Pendidikan berbasis nilai Islam",
    "Lingkungan belajar yang nyaman",
    "Program akademik dan keterampilan",
    "Pembinaan karakter dan prestasi",
];

export default function VideoSection() {
    const [isVideoOpen, setIsVideoOpen] = useState(false);

    return (
        <>
            <section className="relative overflow-hidden bg-slate-950 py-20 sm:py-24">
                {/* Dekorasi latar */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                >
                    <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-emerald-500/15 blur-3xl" />

                    <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-400/10 blur-3xl" />

                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-size-[30px_30px] opacity-30" />
                </div>

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
                    {/* Konten kiri */}
                    <div>
                        <span className="inline-flex rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm font-semibold text-emerald-300">
                            Video Profil Yayasan
                        </span>

                        <h2 className="mt-6 text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
                            Mengenal Lebih Dekat
                            <span className="block text-lime-300">
                                Yayasan Al Ikhlas NW
                            </span>
                        </h2>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
                            Saksikan perjalanan, lingkungan pendidikan, program
                            unggulan, dan berbagai kegiatan Yayasan Pondok
                            Pesantren Al Ikhlas NW Bagik Payung melalui video
                            profil resmi.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {highlights.map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 text-sm text-slate-200"
                                >
                                    <CheckCircle2
                                        size={19}
                                        className="mt-0.5 shrink-0 text-lime-300"
                                    />

                                    <span>{item}</span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                            <button
                                type="button"
                                onClick={() => setIsVideoOpen(true)}
                                className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-lime-300 px-6 py-3.5 text-sm font-bold text-green-950 shadow-lg shadow-black/20 transition duration-300 hover:-translate-y-0.5 hover:bg-lime-200"
                            >
                                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-green-950 text-white">
                                    <Play
                                        size={16}
                                        fill="currentColor"
                                    />
                                </span>

                                Putar Video Profil
                            </button>

                            <Link
                                to="/profil/sejarah"
                                className="group inline-flex items-center justify-center gap-2 rounded-2xl border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur transition hover:bg-white/10"
                            >
                                Tentang Yayasan

                                <ArrowRight
                                    size={18}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </div>

                    {/* Preview video */}
                    <div className="relative">
                        <div className="absolute -inset-4 rounded-[36px] bg-emerald-400/10 blur-2xl" />

                        <button
                            type="button"
                            onClick={() => setIsVideoOpen(true)}
                            aria-label="Putar video profil yayasan"
                            className="group relative block w-full overflow-hidden rounded-[32px] border border-white/10 bg-white/5 p-3 text-left shadow-2xl backdrop-blur"
                        >
                            <div className="relative h-[360px] overflow-hidden rounded-[24px] sm:h-[470px]">
                                <img
                                    src="/images/hero/video-cover.jpg"
                                    alt="Video profil Yayasan Al Ikhlas NW"
                                    className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="relative flex h-24 w-24 items-center justify-center rounded-full bg-white/95 text-emerald-700 shadow-2xl transition duration-300 group-hover:scale-110">
                                        <span className="absolute inset-0 animate-ping rounded-full bg-white/30" />

                                        <Play
                                            size={34}
                                            fill="currentColor"
                                            className="relative ml-1"
                                        />
                                    </div>
                                </div>

                                <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                                        Dokumentasi Resmi
                                    </p>

                                    <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                                        Pendidikan untuk Generasi Masa Depan
                                    </h3>

                                    <p className="mt-3 max-w-xl text-sm leading-6 text-white/75">
                                        Lihat lebih dekat kegiatan pendidikan,
                                        fasilitas, dan suasana belajar di
                                        lingkungan yayasan.
                                    </p>
                                </div>
                            </div>
                        </button>

                        {/* Kartu informasi */}
                        <div className="relative -mt-8 mx-4 grid grid-cols-3 overflow-hidden rounded-3xl bg-white shadow-xl sm:mx-8">
                            <div className="px-3 py-5 text-center">
                                <p className="text-xl font-bold text-emerald-700">
                                    6
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Unit Pendidikan
                                </p>
                            </div>

                            <div className="border-x border-slate-100 px-3 py-5 text-center">
                                <p className="text-xl font-bold text-emerald-700">
                                    25+
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Tahun Mengabdi
                                </p>
                            </div>

                            <div className="px-3 py-5 text-center">
                                <p className="text-xl font-bold text-emerald-700">
                                    5.000+
                                </p>

                                <p className="mt-1 text-xs text-slate-500">
                                    Alumni
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Modal video */}
            {isVideoOpen && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Video profil yayasan"
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
                    onClick={() => setIsVideoOpen(false)}
                >
                    <div
                        className="relative w-full max-w-5xl"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <button
                            type="button"
                            onClick={() => setIsVideoOpen(false)}
                            aria-label="Tutup video"
                            className="absolute -top-14 right-0 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                        >
                            <X size={22} />
                        </button>

                        <div className="overflow-hidden rounded-3xl border border-white/10 bg-black shadow-2xl">
                            <video
                                controls
                                autoPlay
                                className="aspect-video w-full"
                            >
                                <source
                                    src="/videos/profil-yayasan.mp4"
                                    type="video/mp4"
                                />

                                Browser Anda tidak mendukung pemutar video.
                            </video>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}