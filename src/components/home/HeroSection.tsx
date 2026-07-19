import { useEffect, useState } from "react";
import type { ElementType } from "react";
import HeroSlider from "./TestimonialSection";
import HeroStats from "./VideoSection";
import HeroCTA from "./AchievementSection";
import HeroFloatingInfo from "./GalleryPreviewSection";

import {
    ArrowRight,
    PlayCircle,
    ShieldCheck,
    Users,
    GraduationCap,
    School,
    BookOpen,
    CalendarDays,
    MapPin,
    Award,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";

type HeroSlide = {
    id: number;
    image: string;
    eyebrow: string;
    title: string;
    description: string;
};

type FloatingInfo = {
    id: number;
    title: string;
    subtitle: string;
    icon: ElementType;
};

type HeroStat = {
    id: number;
    value: string;
    label: string;
    icon: React.ElementType;
};

const slides: HeroSlide[] = [
    {
        id: 1,
        image: "/images/hero/hero-1.jpg",
        eyebrow: "Membangun Generasi Qur’ani",
        title: "Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung",
        description:
            "Mewujudkan pendidikan Islam yang unggul, modern, berkarakter, dan berlandaskan nilai-nilai Ahlussunnah wal Jama’ah.",
    },
    {
        id: 2,
        image: "/images/hero/hero-2.jpg",
        eyebrow: "Pendidikan Terpadu",
        title: "Lingkungan Belajar Islami untuk Masa Depan Santri",
        description:
            "Mengintegrasikan pendidikan formal, pembinaan pesantren, tahfidz, karakter, dan keterampilan abad modern.",
    },
    {
        id: 3,
        image: "/images/hero/hero-3.jpg",
        eyebrow: "Berakhlak dan Berprestasi",
        title: "Membentuk Santri Cerdas, Mandiri, dan Berdaya Saing",
        description:
            "Memberikan pengalaman belajar yang bermakna melalui program akademik, keagamaan, kepemimpinan, dan ekstrakurikuler.",
    },
    {
        id: 4,
        image: "/images/hero/hero-4.jpg",
        eyebrow: "Yayasan Pendidikan Islam",
        title: "Bersama Membangun Peradaban Melalui Pendidikan",
        description:
            "Menjadi pusat pendidikan, dakwah, dan pengabdian masyarakat yang terus berkembang mengikuti kebutuhan zaman.",
    },
];

const stats: HeroStat[] = [
    {
        id: 1,
        value: "1.500+",
        label: "Santri",
        icon: Users,
    },
    {
        id: 2,
        value: "120+",
        label: "Guru & Ustadz",
        icon: GraduationCap,
    },
    {
        id: 3,
        value: "7",
        label: "Unit Pendidikan",
        icon: School,
    },
    {
        id: 4,
        value: "4.000+",
        label: "Alumni",
        icon: Award,
    },
];

const FloatingInfo: FloatingInfo[] = [
    {
        id: 1,
        title: "PPDB",
        subtitle: "Tahun Ajaran 2025/2026",
        icon: CalendarDays,
    },
    {
        id: 2,
        title: "Akreditasi A",
        subtitle: "Terakreditasi Unggul",
        icon: Award,
    },
    {
        id: 3,
        title: "Kurikulum Merdeka",
        subtitle: "Berbasis Nilai Islam",
        icon: BookOpen,
    },
    {
        id: 4,
        title: "Program Tahfidz",
        subtitle: "Target 5–30 Juz",
        icon: ShieldCheck,
    },
    {
        id: 5,
        title: "Boarding School",
        subtitle: "Pembinaan 24 Jam",
        icon: School,
    },
];

export default function HeroSection() {
    const [activeSlide, setActiveSlide] = useState(0);

    const currentSlide = slides[activeSlide];

    const nextSlide = () => {
        setActiveSlide((prev) => (prev + 1) % slides.length);
    };

    const prevSlide = () => {
        setActiveSlide((prev) =>
            prev === 0 ? slides.length - 1 : prev - 1
        );
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 6000);

        return () => clearInterval(interval);
    }, []);

    return (
        <section className="relative min-h-screen overflow-hidden bg-emerald-950 text-white">
            {/* Background Slideshow */}
            <div className="absolute inset-0">
                {slides.map((slide, index) => (
                    <img
                        key={slide.id}
                        src={slide.image}
                        alt={slide.title}
                        className={`absolute inset-0 h-full w-full object-cover transition-all duration-[1200ms] ease-out ${activeSlide === index
                            ? "scale-100 opacity-100"
                            : "scale-105 opacity-0"
                            }`}
                    />
                ))}

                <div className="absolute inset-0 bg-linear-to-r from-emerald-950 via-emerald-950/85 to-emerald-900/35" />
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 bg-linear-to-t from-emerald-950 via-transparent to-black/35" />
            </div>

            {/* Pattern */}
            <div
                className="absolute inset-0 opacity-[0.06]"
                style={{
                    backgroundImage:
                        "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                    backgroundSize: "34px 34px",
                }}
            />

            {/* Decorative Glow */}
            <div className="absolute -left-32 top-20 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
            <div className="absolute -right-24 bottom-20 h-96 w-96 rounded-full bg-yellow-300/20 blur-3xl" />
            <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-green-400/10 blur-3xl" />

            {/* Main Content */}
            <div className="relative z-10 mx-auto grid min-h-screen max-w-7xl items-center gap-12 px-6 pb-36 pt-32 lg:grid-cols-[1.15fr_0.85fr] lg:px-10 lg:pb-44">
                {/* Left Hero Content */}
                <div className="max-w-3xl">
                    <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-sm font-semibold text-emerald-50 shadow-lg backdrop-blur-md">
                        <ShieldCheck size={17} className="text-yellow-300" />
                        {currentSlide.eyebrow}
                    </div>

                    <h1 className="mt-7 max-w-4xl text-4xl font-black leading-tight tracking-tight md:text-6xl lg:text-7xl">
                        {currentSlide.title}
                    </h1>

                    <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50/95 md:text-lg">
                        {currentSlide.description}
                    </p>

                    <div className="mt-9 flex flex-wrap gap-4">
                        <a
                            href="/ppdb"
                            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-6 py-4 text-sm font-extrabold text-white shadow-xl shadow-emerald-950/30 transition hover:-translate-y-0.5 hover:bg-emerald-500"
                        >
                            <BookOpen size={19} />
                            PPDB Online
                            <ArrowRight size={18} />
                        </a>

                        <a
                            href="/profil"
                            className="inline-flex items-center gap-3 rounded-xl border border-white/25 bg-white/10 px-6 py-4 text-sm font-extrabold text-white shadow-xl backdrop-blur-md transition hover:-translate-y-0.5 hover:bg-white/20"
                        >
                            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-emerald-800">
                                <PlayCircle size={20} />
                            </span>
                            Video Profil
                        </a>
                    </div>

                    <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-emerald-50/90">
                        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
                            <MapPin size={15} className="text-yellow-300" />
                            Bagik Payung
                        </div>

                        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
                            <ShieldCheck size={15} className="text-yellow-300" />
                            Berbasis Pesantren
                        </div>

                        <div className="flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 backdrop-blur">
                            <Award size={15} className="text-yellow-300" />
                            Pendidikan Karakter
                        </div>
                    </div>
                </div>

                {/* Part 1B dilanjutkan di sini */}
                {/* Right Hero Content */}
                <div className="relative hidden lg:block">
                    <div className="absolute -inset-6 border-radius: 2rem bg-yellow-300/20 blur-3xl" />

                    <div className="relative overflow-hidden border-radius: 2rem border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                        <div className="relative overflow-hidden rounded-[1.6rem]">
                            <img
                                src={currentSlide.image}
                                alt={currentSlide.title}
                                className="height: 520px w-full object-cover transition-all duration-700"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-emerald-950/90 via-transparent to-transparent" />

                            <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-emerald-950/80 p-5 backdrop-blur-xl">
                                <p className="flex items-center gap-2 text-sm font-semibold text-yellow-300">
                                    <MapPin size={16} />
                                    YPP Al Ikhlas NW Bagik Payung
                                </p>

                                <h3 className="mt-2 text-2xl font-extrabold text-white">
                                    {currentSlide.eyebrow}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-emerald-100">
                                    Pendidikan formal, pesantren, pembinaan akhlak,
                                    dan pengembangan potensi santri dalam satu
                                    lingkungan pendidikan terpadu.
                                </p>
                            </div>
                        </div>

                        {/* Slide Control */}

                        <div className="absolute bottom-6 right-6 flex items-center gap-2">
                            <button
                                type="button"
                                onClick={prevSlide}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-emerald-900 shadow-lg transition hover:bg-yellow-300"
                                aria-label="Slide sebelumnya"
                            >
                                <ChevronLeft size={22} />
                            </button>

                            <button
                                type="button"
                                onClick={nextSlide}
                                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-emerald-900 shadow-lg transition hover:bg-yellow-300"
                                aria-label="Slide berikutnya"
                            >
                                <ChevronRight size={22} />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Slide Number */}
            <div className="absolute bottom-40 left-6 z-20 hidden items-center gap-4 text-sm font-bold text-white md:left-10 lg:flex">
                <span>
                    {String(activeSlide + 1).padStart(2, "0")}
                </span>

                <div className="h-px w-36 bg-white/50" />

                <span className="text-white/60">
                    {String(slides.length).padStart(2, "0")}
                </span>
            </div>

            {/* Mobile Slide Dots */}
            <div className="absolute bottom-36 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2 lg:hidden">
                {slides.map((slide, index) => (
                    <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        className={`h-2.5 rounded-full transition-all ${activeSlide === index
                            ? "w-9 bg-yellow-300"
                            : "w-2.5 bg-white/50"
                            }`}
                        aria-label={`Pilih slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Desktop Slide Dots */}

            <div className="absolute bottom-24 left-1/2 z-20 hidden -translate-x-1/2 items-center gap-2 lg:flex">
                {slides.map((slide, index) => (
                    <button
                        key={slide.id}
                        type="button"
                        onClick={() => setActiveSlide(index)}
                        className={`h-2.5 rounded-full transition-all ${activeSlide === index
                            ? "w-10 bg-yellow-300"
                            : "w-2.5 bg-white/50"
                            }`}
                        aria-label={`Pilih slide ${index + 1}`}
                    />
                ))}
            </div>

            {/* Floating Statistics */}

            <div className="relative z-30 mx-auto -mt-28 max-w-6xl px-6 pb-12 lg:-mt-36">
                <div className="grid grid-cols-2 gap-4 border-radius: 2rem border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-xl md:grid-cols-4">
                    {stats.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <div
                                key={stat.id}
                                className="group rounded-3xl bg-white p-5 text-emerald-950 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl md:p-6"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition group-hover:bg-emerald-700 group-hover:text-white">
                                    <Icon size={25} />
                                </div>

                                <h3 className="mt-5 text-2xl font-black md:text-3xl">
                                    {stat.value}
                                </h3>

                                <p className="mt-1 text-sm font-semibold leading-6 text-slate-600">
                                    {stat.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Quick Access */}

            <div className="relative z-30 mx-auto max-w-6xl px-6 pb-16">
                <div className="grid gap-4 md:grid-cols-3">
                    <a
                        href="/profil"
                        className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white">
                                <School size={25} />
                            </div>

                            <div>
                                <h3 className="text-lg font-extrabold text-slate-900">
                                    Profil Yayasan
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    Kenali sejarah, visi misi, dan struktur
                                    Yayasan Pondok Pesantren Al Ikhlas NW.
                                </p>

                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                                    Lihat Profil
                                    <ArrowRight size={16} />
                                </span>
                            </div>
                        </div>
                    </a>

                    <a
                        href="/unit-pendidikan"
                        className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white">
                                <GraduationCap size={25} />
                            </div>

                            <div>
                                <h3 className="text-lg font-extrabold text-slate-900">
                                    Unit Pendidikan
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    RA, MI, MTs, MA, SMK, dan Pondok Pesantren
                                    dalam satu lingkungan pendidikan terpadu.
                                </p>

                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                                    Lihat Unit
                                    <ArrowRight size={16} />
                                </span>
                            </div>
                        </div>
                    </a>

                    <a
                        href="/kontak"
                        className="group rounded-3xl border border-emerald-100 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                    >
                        <div className="flex items-start gap-4">
                            <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 group-hover:bg-emerald-700 group-hover:text-white">
                                <MapPin size={25} />
                            </div>

                            <div>
                                <h3 className="text-lg font-extrabold text-slate-900">
                                    Lokasi & Kontak
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-600">
                                    Hubungi panitia PPDB atau kunjungi langsung
                                    lingkungan yayasan di Bagik Payung.
                                </p>

                                <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-emerald-700">
                                    Hubungi Kami
                                    <ArrowRight size={16} />
                                </span>
                            </div>
                        </div>
                    </a>
                </div>
            </div>

            {/* Scroll Indicator */}

            <div className="absolute bottom-8 right-8 z-40 hidden items-center gap-3 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-sm font-semibold text-white backdrop-blur-md lg:flex">
                Scroll
                <ChevronRight size={17} className="rotate-90 animate-bounce text-yellow-300" />
            </div>

            {/* Bottom Gradient */}
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-white via-white/30 to-transparent" />
        </section>
    );
}