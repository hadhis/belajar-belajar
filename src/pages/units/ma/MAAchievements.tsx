// src/pages/unit/ra/RAAchievements.tsx

import {
    ArrowLeft,
    ArrowRight,
    Award,
    CalendarDays,
    CheckCircle2,
    Crown,
    GraduationCap,
    Medal,
    School,
    Sparkles,
    Star,
    Target,
    Trophy,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Achievement {
    id: number;
    title: string;
    category: string;
    level: string;
    year: string;
    result: string;
    description: string;
    image: string;
    icon: typeof Trophy;
}

const achievementStats = [
    {
        id: 1,
        value: "25+",
        label: "Prestasi Diraih",
        icon: Trophy,
    },
    {
        id: 2,
        value: "12",
        label: "Prestasi Tingkat Kecamatan",
        icon: Medal,
    },
    {
        id: 3,
        value: "8",
        label: "Prestasi Tingkat Kabupaten",
        icon: Award,
    },
    {
        id: 4,
        value: "5",
        label: "Prestasi Nonakademik",
        icon: Sparkles,
    },
];

const featuredAchievements: Achievement[] = [
    {
        id: 1,
        title: "Juara I Lomba Hafalan Surah Pendek",
        category: "Keagamaan",
        level: "Tingkat Kecamatan",
        year: "2026",
        result: "Juara I",
        description:
            "Peserta didik MA NW Al Ikhlas Bagik Payung berhasil meraih juara pertama dalam lomba hafalan surah pendek tingkat kecamatan.",
        image: "/images/unit/ma/achievements/prestasi-tahfiz.jpg",
        icon: Trophy,
    },
    {
        id: 2,
        title: "Juara II Lomba Mewarnai Anak",
        category: "Seni",
        level: "Tingkat Kabupaten",
        year: "2025",
        result: "Juara II",
        description:
            "Prestasi diraih melalui kegiatan mewarnai yang menampilkan kreativitas, ketelitian, dan keberanian peserta didik.",
        image: "/images/unit/ma/achievements/prestasi-mewarnai.jpg",
        icon: Medal,
    },
    {
        id: 3,
        title: "Juara Favorit Pentas Seni Anak",
        category: "Kreativitas",
        level: "Tingkat Kecamatan",
        year: "2025",
        result: "Juara Favorit",
        description:
            "Tim peserta didik tampil percaya diri dalam pentas seni anak melalui gerak, lagu, dan penampilan kelompok.",
        image: "/images/unit/ma/achievements/prestasi-seni.jpg",
        icon: Star,
    },
];

const achievements: Achievement[] = [
    {
        id: 1,
        title: "Juara I Hafalan Doa Harian",
        category: "Keagamaan",
        level: "Tingkat Kecamatan",
        year: "2026",
        result: "Juara I",
        description:
            "Prestasi dalam lomba hafalan doa harian untuk peserta didik RA.",
        image: "/images/unit/ma/achievements/achievement-01.jpg",
        icon: Trophy,
    },
    {
        id: 2,
        title: "Juara II Lomba Mewarnai",
        category: "Seni",
        level: "Tingkat Kabupaten",
        year: "2026",
        result: "Juara II",
        description:
            "Peserta didik menunjukkan kemampuan seni dan kreativitas melalui karya mewarnai.",
        image: "/images/unit/ma/achievements/achievement-02.jpg",
        icon: Medal,
    },
    {
        id: 3,
        title: "Juara III Gerak dan Lagu",
        category: "Seni Pertunjukan",
        level: "Tingkat Kecamatan",
        year: "2025",
        result: "Juara III",
        description:
            "Prestasi kelompok dalam kegiatan gerak dan lagu anak usia dini.",
        image: "/images/unit/ma/achievements/achievement-03.jpg",
        icon: Award,
    },
    {
        id: 4,
        title: "Juara Favorit Fashion Show Islami",
        category: "Kreativitas",
        level: "Tingkat Kecamatan",
        year: "2025",
        result: "Juara Favorit",
        description:
            "Penampilan percaya diri peserta didik dalam kegiatan fashion show islami.",
        image: "/images/unit/ma/achievements/achievement-04.jpg",
        icon: Crown,
    },
    {
        id: 5,
        title: "Juara I Lomba Adzan Anak",
        category: "Keagamaan",
        level: "Tingkat Desa",
        year: "2024",
        result: "Juara I",
        description:
            "Peserta didik meraih prestasi melalui kemampuan melafalkan adzan dengan baik.",
        image: "/images/unit/ma/achievements/achievement-05.jpg",
        icon: Trophy,
    },
    {
        id: 6,
        title: "Juara II Lomba Kolase",
        category: "Keterampilan",
        level: "Tingkat Kecamatan",
        year: "2024",
        result: "Juara II",
        description:
            "Prestasi dalam membuat karya kolase kreatif dari berbagai bahan sederhana.",
        image: "/images/unit/ma/achievements/achievement-06.jpg",
        icon: Medal,
    },
];

const schoolAwards = [
    {
        id: 1,
        title: "MA NW Al Ikhlas Aktif dalam Kegiatan Kecamatan",
        year: "2026",
        description:
            "Penghargaan atas partisipasi aktif dalam kegiatan pendidikan anak usia dini tingkat kecamatan.",
        icon: School,
    },
    {
        id: 2,
        title: "Apresiasi Pembinaan Tahfiz Anak",
        year: "2025",
        description:
            "Apresiasi atas konsistensi pembinaan hafalan surah pendek dan doa harian bagi peserta didik.",
        icon: Award,
    },
    {
        id: 3,
        title: "Sekolah Ramah Anak",
        year: "2025",
        description:
            "Penghargaan atas upaya menciptakan lingkungan belajar yang aman, nyaman, dan menyenangkan.",
        icon: Users,
    },
    {
        id: 4,
        title: "Partisipasi Terbaik Pentas Seni",
        year: "2024",
        description:
            "Penghargaan bagi satuan pendidikan yang aktif mengembangkan kreativitas dan seni peserta didik.",
        icon: Sparkles,
    },
];

const gallery = [
    {
        id: 1,
        title: "Penyerahan Piala",
        image: "/images/unit/ma/achievements/gallery-01.jpg",
    },
    {
        id: 2,
        title: "Lomba Mewarnai",
        image: "/images/unit/ma/achievements/gallery-02.jpg",
    },
    {
        id: 3,
        title: "Pentas Seni",
        image: "/images/unit/ma/achievements/gallery-03.jpg",
    },
    {
        id: 4,
        title: "Lomba Keagamaan",
        image: "/images/unit/ma/achievements/gallery-04.jpg",
    },
    {
        id: 5,
        title: "Kegiatan Kelompok",
        image: "/images/unit/ma/achievements/gallery-05.jpg",
    },
    {
        id: 6,
        title: "Apresiasi Peserta Didik",
        image: "/images/unit/ma/achievements/gallery-06.jpg",
    },
];

export default function MAAchievements() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/ra"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MA NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Trophy size={17} />
                            Prestasi MA NW Al Ikhlas
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Tumbuh, Berkarya,
                            <span className="block text-emerald-200">
                                dan Berprestasi
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Dokumentasi pencapaian peserta didik dan satuan
                            pendidikan MA NW Al Ikhlas Bagik Payung dalam bidang
                            keagamaan, seni, keterampilan, dan kreativitas.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#prestasi-unggulan"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Prestasi
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                to="/unit/ra/profil"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Profil MA NW Al Ikhlas
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Keagamaan",
                                "Seni dan kreativitas",
                                "Keterampilan anak",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-2"
                                >
                                    <CheckCircle2
                                        size={18}
                                        className="text-emerald-300"
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/unit/ma/achievements/hero-achievements.jpg"
                                alt="Prestasi peserta didik MA NW Al Ikhlas Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Trophy size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Semangat Kami
                                    </p>
                                    <p className="font-black">
                                        Berani dan Percaya Diri
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-slate-50 to-transparent" />
            </section>

            {/* BREADCRUMB */}
            <section className="px-6 pt-10 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
                        <Link
                            to="/"
                            className="transition hover:text-green-700"
                        >
                            Beranda
                        </Link>

                        <span>/</span>

                        <Link
                            to="/unit/ra"
                            className="transition hover:text-green-700"
                        >
                            MA NW Al ikhlas
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Prestasi
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {achievementStats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.id}
                                className="group flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                    <Icon size={27} />
                                </div>

                                <div>
                                    <p className="text-3xl font-black text-slate-900">
                                        {item.value}
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-slate-500">
                                        {item.label}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* INTRO */}
            <section className="px-6 pb-24 pt-8 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/ra/achievements/pembinaan-prestasi.jpg"
                                alt="Pembinaan prestasi peserta didik RA"
                                className="h-[520px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -right-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:right-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Star size={24} fill="currentColor" />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Setiap Anak Memiliki Potensi
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Sekolah memberi ruang bagi anak untuk
                                        mencoba, belajar, dan tampil percaya
                                        diri.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Target size={17} />
                            Pembinaan Prestasi
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Prestasi sebagai Bagian dari Proses Tumbuh Kembang
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Prestasi di MA NW Al Ikhlas Bagik Payung tidak hanya dinilai
                            dari perolehan juara, tetapi juga dari keberanian,
                            proses belajar, kerja sama, kreativitas, dan
                            kepercayaan diri peserta didik.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Guru memberikan pendampingan sesuai minat dan bakat
                            anak melalui kegiatan seni, keagamaan, keterampilan,
                            gerak, bahasa, dan kreativitas.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Mengembangkan rasa percaya diri",
                                "Menumbuhkan semangat belajar",
                                "Menghargai proses dan usaha",
                                "Mengembangkan minat dan bakat",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-green-600"
                                    />

                                    <p className="font-semibold text-slate-700">
                                        {item}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURED ACHIEVEMENTS */}
            <section
                id="prestasi-unggulan"
                className="scroll-mt-24 bg-white px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Crown size={17} />
                            Prestasi Unggulan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Pencapaian Terbaik Peserta Didik
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Beberapa pencapaian yang menjadi kebanggaan MA NW Al Ikhlas
                            Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-8 lg:grid-cols-3">
                        {featuredAchievements.map((achievement) => {
                            const Icon = achievement.icon;

                            return (
                                <article
                                    key={achievement.id}
                                    className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={achievement.image}
                                            alt={achievement.title}
                                            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950/80 to-transparent" />

                                        <div className="absolute left-5 top-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-400 text-amber-950 shadow-lg">
                                            <Icon size={24} />
                                        </div>

                                        <span className="absolute bottom-5 left-5 rounded-full bg-green-600 px-3 py-1.5 text-xs font-black text-white">
                                            {achievement.result}
                                        </span>
                                    </div>

                                    <div className="p-7">
                                        <div className="flex flex-wrap gap-2">
                                            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                                {achievement.category}
                                            </span>

                                            <span className="rounded-full bg-slate-200 px-3 py-1 text-xs font-bold text-slate-600">
                                                {achievement.year}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-xl font-black text-slate-900">
                                            {achievement.title}
                                        </h3>

                                        <p className="mt-2 text-sm font-bold text-green-700">
                                            {achievement.level}
                                        </p>

                                        <p className="mt-4 text-sm leading-7 text-slate-600">
                                            {achievement.description}
                                        </p>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ACHIEVEMENT LIST */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <Medal size={17} />
                                Daftar Prestasi
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Rekam Jejak Prestasi MA NW Al Ikhlas
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Prestasi peserta didik dalam berbagai bidang dan
                                tingkat kegiatan.
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                        {achievements.map((achievement) => {
                            const Icon = achievement.icon;

                            return (
                                <article
                                    key={achievement.id}
                                    className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={achievement.image}
                                            alt={achievement.title}
                                            className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                                        />

                                        <div className="absolute left-5 top-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/90 text-amber-600 shadow-lg backdrop-blur-sm">
                                            <Icon size={22} />
                                        </div>
                                    </div>

                                    <div className="p-6">
                                        <div className="flex items-center justify-between gap-3">
                                            <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                                                {achievement.result}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                                                <CalendarDays size={15} />
                                                {achievement.year}
                                            </span>
                                        </div>

                                        <h3 className="mt-5 text-xl font-black text-slate-900">
                                            {achievement.title}
                                        </h3>

                                        <p className="mt-2 text-sm font-bold text-green-700">
                                            {achievement.level}
                                        </p>

                                        <p className="mt-4 text-sm leading-7 text-slate-600">
                                            {achievement.description}
                                        </p>

                                        <div className="mt-5 border-t border-slate-100 pt-4">
                                            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                                                Kategori
                                            </p>

                                            <p className="mt-1 text-sm font-black text-slate-700">
                                                {achievement.category}
                                            </p>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SCHOOL AWARDS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Award size={17} />
                            Penghargaan Sekolah
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Apresiasi untuk Satuan Pendidikan
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Penghargaan yang diterima sekolah atas partisipasi,
                            pembinaan, dan pelayanan pendidikan.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {schoolAwards.map((award) => {
                            const Icon = award.icon;

                            return (
                                <article
                                    key={award.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <span className="mt-6 inline-flex rounded-full bg-amber-100 px-3 py-1 text-xs font-black text-amber-700">
                                        {award.year}
                                    </span>

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        {award.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {award.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <GraduationCap size={17} />
                            Program Pembinaan
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Mengembangkan Potensi Anak Sejak Dini
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Program pembinaan prestasi dilaksanakan secara
                            menyenangkan tanpa memberikan tekanan berlebihan
                            kepada peserta didik.
                        </p>

                        <div className="mt-9 space-y-4">
                            {[
                                "Latihan hafalan surah dan doa harian",
                                "Kegiatan seni, tari, dan gerak lagu",
                                "Pembinaan menggambar dan mewarnai",
                                "Kegiatan bercerita dan tampil di depan kelas",
                                "Permainan keterampilan dan kreativitas",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="mt-0.5 shrink-0 text-emerald-300"
                                    />

                                    <p className="font-semibold">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[520px]">
                        <img
                            src="/images/unit/ra/achievements/latihan-prestasi.jpg"
                            alt="Latihan prestasi peserta didik RA"
                            className="h-full min-h-[520px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* GALLERY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <Sparkles size={17} />
                                Dokumentasi
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Momen Prestasi Peserta Didik
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Dokumentasi kegiatan lomba, penyerahan
                                penghargaan, dan pembinaan peserta didik.
                            </p>
                        </div>

                        <Link
                            to="/unit/ra/galeri"
                            className="inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Lihat Galeri Lengkap
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {gallery.map((item) => (
                            <article
                                key={item.id}
                                className="group relative overflow-hidden rounded-3xl"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/10 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6">
                                    <p className="text-lg font-black text-white">
                                        {item.title}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 py-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-green-800 via-emerald-700 to-green-600 px-7 py-14 text-white shadow-2xl sm:px-12 lg:px-16">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="font-bold text-emerald-200">
                                Tumbuh dan Berprestasi
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Kembangkan Potensi Anak Bersama MA NW Bagik Payung
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Bergabunglah bersama lingkungan pendidikan yang
                                mendukung keberanian, kreativitas, karakter, dan
                                potensi setiap anak.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <Link
                                to="/unit/ma/ppdb"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-green-800 shadow-xl transition hover:bg-emerald-50"
                            >
                                Daftar Sekarang
                                <ArrowRight size={19} />
                            </Link>

                            <Link
                                to="/kontak"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                Hubungi Kami
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}