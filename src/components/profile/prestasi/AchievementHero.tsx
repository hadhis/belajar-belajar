
import {
    Award,
    ChevronRight,
    Medal,
    Sparkles,
    Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AchievementHero() {
    return (
        <section id="daftar-prestasi" className="relative isolate overflow-hidden bg-emerald-950">
            {/* Background image */}
            <div className="absolute inset-0 -z-20">
                <img
                    src="/images/prestasi/achievement-hero.jpg"
                    alt="Prestasi Yayasan Al Ikhlas NW"
                    className="h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-linear-to-r from-emerald-950 via-emerald-950/95 to-emerald-900/50" />

                <div className="absolute inset-0 bg-linear-to-t from-emerald-950 via-transparent to-emerald-950/20" />
            </div>

            {/* Decorative blur */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-20 -z-10 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 -z-10 h-96 w-96 rounded-full bg-amber-300/10 blur-3xl"
            />

            {/* Decorative pattern */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-[0.07]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                    backgroundSize: "28px 28px",
                }}
            />

            <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-12 px-5 pb-20 pt-32 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:pb-24 lg:pt-36">
                {/* Left content */}
                <div className="max-w-3xl">
                    {/* Breadcrumb */}
                    <nav
                        aria-label="Breadcrumb"
                        className="mb-8 flex flex-wrap items-center gap-2 text-sm text-emerald-100/80"
                    >
                        <Link
                            to="/"
                            className="transition-colors hover:text-white"
                        >
                            Beranda
                        </Link>

                        <ChevronRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />

                        <Link
                            to="/profil"
                            className="transition-colors hover:text-white"
                        >
                            Profil
                        </Link>

                        <ChevronRight
                            aria-hidden="true"
                            className="h-4 w-4"
                        />

                        <span
                            aria-current="page"
                            className="font-medium text-amber-300"
                        >
                            Prestasi
                        </span>
                    </nav>

                    {/* Badge */}
                    <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200 backdrop-blur-md">
                        <Sparkles className="h-4 w-4" />
                        Prestasi dan Penghargaan
                    </div>

                    <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
                        Jejak Prestasi,
                        <span className="mt-1 block text-amber-300">
                            Inspirasi untuk Negeri
                        </span>
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50/85 sm:text-lg">
                        Menampilkan berbagai pencapaian membanggakan dari
                        peserta didik, guru, dan seluruh unit pendidikan di
                        bawah naungan Yayasan Pondok Pesantren Al Ikhlas
                        Nahdlatul Wathan Bagik Payung.
                    </p>

                    {/* Quick information */}
                    <div className="mt-9 grid max-w-2xl gap-4 sm:grid-cols-3">
                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-emerald-950">
                                <Trophy className="h-5 w-5" />
                            </div>

                            <p className="text-2xl font-bold text-white">
                                50+
                            </p>

                            <p className="mt-1 text-sm text-emerald-100/75">
                                Penghargaan
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-emerald-950">
                                <Medal className="h-5 w-5" />
                            </div>

                            <p className="text-2xl font-bold text-white">
                                25+
                            </p>

                            <p className="mt-1 text-sm text-emerald-100/75">
                                Juara Kompetisi
                            </p>
                        </div>

                        <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md">
                            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-amber-300 text-emerald-950">
                                <Award className="h-5 w-5" />
                            </div>

                            <p className="text-2xl font-bold text-white">
                                6
                            </p>

                            <p className="mt-1 text-sm text-emerald-100/75">
                                Unit Pendidikan
                            </p>
                        </div>
                    </div>

                    {/* Scroll button */}
                    <a
                        href="#daftar-prestasi"
                        className="mt-9 inline-flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-amber-950/20 transition hover:-translate-y-0.5 hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
                    >
                        Lihat Daftar Prestasi
                        <ChevronRight className="h-4 w-4" />
                    </a>
                </div>

                {/* Right visual */}
                <div className="relative hidden lg:block">
                    <div className="relative mx-auto max-w-md">
                        <div className="absolute -inset-5 rounded-[2.5rem] border border-amber-300/20 bg-white/5 backdrop-blur-sm" />

                        <div className="relative overflow-hidden rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl shadow-black/30 backdrop-blur-xl">
                            <img
                                src="/images/prestasi/achievement-card.jpg"
                                alt="Siswa berprestasi Yayasan Al Ikhlas NW"
                                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
                            />

                            <div className="absolute inset-x-8 bottom-8 rounded-2xl border border-white/20 bg-emerald-950/85 p-5 backdrop-blur-xl">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-emerald-950">
                                        <Trophy className="h-6 w-6" />
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-300">
                                            Prestasi Terbaik
                                        </p>

                                        <p className="mt-1 font-bold leading-snug text-white">
                                            Berkarya, Berprestasi, dan
                                            Menginspirasi
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Floating award card */}
                        <div className="absolute -left-16 top-16 rounded-2xl border border-white/20 bg-white/95 p-4 shadow-xl">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <Medal className="h-6 w-6" />
                                </div>

                                <div>
                                    <p className="text-xs font-medium text-slate-500">
                                        Tingkat Prestasi
                                    </p>

                                    <p className="font-bold text-slate-900">
                                        Nasional
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Floating star */}
                        <div className="absolute -right-7 -top-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-amber-200/30 bg-amber-300 shadow-xl shadow-amber-950/20">
                            <Award className="h-9 w-9 text-emerald-950" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom curve */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0"
            >
                <svg
                    viewBox="0 0 1440 110"
                    className="block w-full"
                    preserveAspectRatio="none"
                >
                    <path
                        d="M0,65 C280,115 520,15 780,52 C1040,88 1210,112 1440,42 L1440,110 L0,110 Z"
                        className="fill-slate-50"
                    />
                </svg>
            </div>
        </section>
    );
}