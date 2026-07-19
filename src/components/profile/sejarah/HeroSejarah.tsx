
import {
    ArrowRight,
    BookOpen,
    ChevronRight,
    Home,
    Landmark,
    Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

interface HeroSejarahProps {
    image?: string;
}

export default function HeroSejarah({
    image = "/images/sejarah/hero-sejarah.jpg",
}: HeroSejarahProps) {
    return (
        <section className="relative isolate overflow-hidden bg-slate-950">
            {/* Background image */}
            <div className="absolute inset-0 -z-30">
                <img
                    src={image}
                    alt="Gedung Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung"
                    className="h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-slate-950/75" />
                <div className="absolute inset-0 bg-linear-to-r from-emerald-950 via-emerald-950/90 to-slate-950/45" />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-transparent to-transparent" />
            </div>

            {/* Decorative blur */}
            <div
                aria-hidden="true"
                className="absolute -left-24 top-20 -z-20 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-24 bottom-0 -z-20 h-80 w-80 rounded-full bg-lime-300/10 blur-3xl"
            />

            {/* Decorative pattern */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at center, white 1px, transparent 1px)",
                    backgroundSize: "28px 28px",
                }}
            />

            <div className="mx-auto flex min-h-[620px] max-w-7xl items-center px-5 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-36 lg:min-h-[720px] lg:px-8 lg:pb-24 lg:pt-40">
                <div className="grid w-full items-center gap-12 lg:grid-cols-[1.08fr_0.92fr]">
                    {/* Left content */}
                    <div className="max-w-3xl">
                        {/* Breadcrumb */}
                        <nav
                            aria-label="Breadcrumb"
                            className="mb-7 flex flex-wrap items-center gap-2 text-sm text-emerald-100/80"
                        >
                            <Link
                                to="/"
                                className="inline-flex items-center gap-2 transition hover:text-white"
                            >
                                <Home className="h-4 w-4" />
                                Beranda
                            </Link>

                            <ChevronRight className="h-4 w-4 text-emerald-300/60" />

                            <span>Profil</span>

                            <ChevronRight className="h-4 w-4 text-emerald-300/60" />

                            <span
                                aria-current="page"
                                className="font-medium text-white"
                            >
                                Sejarah Yayasan
                            </span>
                        </nav>

                        {/* Badge */}
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/25 bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-50 shadow-lg shadow-emerald-950/20 backdrop-blur-md">
                            <Sparkles className="h-4 w-4 text-amber-300" />
                            Mengenal perjalanan yayasan
                        </div>

                        <h1 className="max-w-3xl text-4xl font-black leading-[1.1] tracking-tight text-white sm:text-5xl lg:text-6xl xl:text-7xl">
                            Sejarah
                            <span className="block bg-linear-to-r from-emerald-300 via-lime-200 to-amber-200 bg-clip-text text-transparent">
                                YPP Al Ikhlas NW
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                            Menelusuri perjalanan Yayasan Pondok Pesantren Al
                            Ikhlas Nahdlatul Wathan Bagik Payung dalam membangun
                            pendidikan, membina generasi, dan melayani masyarakat
                            dari masa ke masa.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <a
                                href="#perjalanan-sejarah"
                                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-emerald-500 px-6 py-3 font-bold text-white shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-400 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-emerald-300/50"
                            >
                                Lihat Perjalanan Sejarah
                                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
                            </a>

                            <Link
                                to="/profil/visi-misi"
                                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3 font-bold text-white backdrop-blur-md transition hover:-translate-y-0.5 hover:border-white/40 hover:bg-white/15 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
                            >
                                <BookOpen className="h-5 w-5" />
                                Visi dan Misi
                            </Link>
                        </div>

                        {/* Mobile facts */}
                        <div className="mt-10 grid grid-cols-2 gap-3 sm:max-w-xl sm:grid-cols-3 lg:hidden">
                            <FactItem value="1998" label="Awal Berdiri" />
                            <FactItem value="25+" label="Tahun Mengabdi" />
                            <FactItem
                                value="6"
                                label="Unit Pendidikan"
                                className="col-span-2 sm:col-span-1"
                            />
                        </div>
                    </div>

                    {/* Right card */}
                    <div className="hidden lg:block">
                        <div className="relative ml-auto max-w-md">
                            <div className="absolute -inset-4 rounded-[2rem] bg-linear-to-br from-emerald-400/20 to-amber-300/10 blur-2xl" />

                            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-white/10 p-3 shadow-2xl shadow-black/30 backdrop-blur-xl">
                                <div className="relative overflow-hidden rounded-[1.5rem]">
                                    <img
                                        src={image}
                                        alt="Dokumentasi perjalanan YPP Al Ikhlas NW"
                                        className="h-[420px] w-full object-cover transition duration-700 hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/15 to-transparent" />

                                    <div className="absolute inset-x-0 bottom-0 p-7">
                                        <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-500 text-white shadow-lg">
                                            <Landmark className="h-6 w-6" />
                                        </div>

                                        <p className="text-sm font-bold uppercase tracking-[0.22em] text-emerald-200">
                                            Jejak Pengabdian
                                        </p>

                                        <h2 className="mt-2 text-2xl font-extrabold leading-tight text-white">
                                            Bertumbuh bersama masyarakat dan
                                            pendidikan umat
                                        </h2>
                                    </div>
                                </div>

                                <div className="grid grid-cols-3 gap-3 p-3 pt-6">
                                    <FactItem value="1998" label="Awal Berdiri" />
                                    <FactItem
                                        value="25+"
                                        label="Tahun Mengabdi"
                                    />
                                    <FactItem
                                        value="6"
                                        label="Unit Pendidikan"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom curve */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 bottom-0 h-10 bg-slate-50 [clip-path:polygon(0_72%,100%_0,100%_100%,0_100%)] sm:h-16"
            />
        </section>
    );
}

interface FactItemProps {
    value: string;
    label: string;
    className?: string;
}

function FactItem({ value, label, className = "" }: FactItemProps) {
    return (
        <div
            className={`rounded-2xl border border-white/15 bg-white/10 px-4 py-4 text-center backdrop-blur-md ${className}`}
        >
            <p className="text-2xl font-black text-white">{value}</p>
            <p className="mt-1 text-xs font-medium leading-5 text-emerald-100/80">
                {label}
            </p>
        </div>
    );
}