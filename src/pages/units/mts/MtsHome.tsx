// src/pages/units/mi01/MI01Home.tsx

import {
    ArrowRight,
    Award,
    BookOpen,
    Building2,
    CalendarDays,
    CheckCircle2,
    ChevronRight,
    GraduationCap,
    Images,
    MapPin,
    MessageCircle,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    Trophy,
    UserRound,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface StatisticItem {
    label: string;
    value: string;
    description: string;
    icon: typeof Users;
}

interface ProgramItem {
    title: string;
    description: string;
    icon: typeof BookOpen;
}

interface FacilityItem {
    title: string;
    description: string;
    image: string;
}

interface NewsItem {
    id: number;
    title: string;
    excerpt: string;
    date: string;
    category: string;
    image: string;
}

const statistics: StatisticItem[] = [
    {
        label: "Peserta Didik",
        value: "240+",
        description: "Siswa aktif MTs NW Al Ikhlas",
        icon: Users,
    },
    {
        label: "Guru & Staf",
        value: "24",
        description: "Tenaga pendidik profesional",
        icon: UserRound,
    },
    {
        label: "Ruang Belajar",
        value: "12",
        description: "Ruang kelas yang nyaman",
        icon: Building2,
    },
    {
        label: "Prestasi",
        value: "35+",
        description: "Prestasi akademik dan nonakademik",
        icon: Trophy,
    },
];

const programs: ProgramItem[] = [
    {
        title: "Tahfiz Al-Qur'an",
        description:
            "Program hafalan Al-Qur'an secara bertahap dengan pendampingan guru.",
        icon: BookOpen,
    },
    {
        title: "Pembiasaan Ibadah",
        description:
            "Membentuk kebiasaan salat, doa harian, dan akhlak Islami.",
        icon: ShieldCheck,
    },
    {
        title: "Literasi dan Numerasi",
        description:
            "Penguatan kemampuan membaca, menulis, berhitung, dan berpikir kritis.",
        icon: GraduationCap,
    },
    {
        title: "Pengembangan Bakat",
        description:
            "Kegiatan seni, olahraga, pramuka, dan kreativitas peserta didik.",
        icon: Star,
    },
];

const facilities: FacilityItem[] = [
    {
        title: "Ruang Kelas",
        description:
            "Ruang belajar yang nyaman, bersih, dan mendukung pembelajaran aktif.",
        image: "/images/units/mts/facilities/classroom.jpg",
    },
    {
        title: "Perpustakaan",
        description:
            "Koleksi buku pembelajaran, literasi, agama, dan pengetahuan umum.",
        image: "/images/units/mts/facilities/library.jpg",
    },
    {
        title: "Lapangan Sekolah",
        description:
            "Area kegiatan olahraga, upacara, dan aktivitas luar ruangan.",
        image: "/images/units/mts/facilities/field.jpg",
    },
];

const latestNews: NewsItem[] = [
    {
        id: 1,
        title: "Kegiatan Imtaq dan Pembinaan Karakter Siswa",
        excerpt:
            "Kegiatan pembiasaan keagamaan untuk membentuk siswa yang disiplin dan berakhlak.",
        date: "10 Juli 2026",
        category: "Kegiatan",
        image: "/images/units/mts/news/imtaq.jpg",
    },
    {
        id: 2,
        title: "Prestasi Siswa MTs NW Al Ikhlas Tingkat Kecamatan",
        excerpt:
            "Siswa MTs NW Al Ikhlas berhasil meraih prestasi dalam bidang akademik dan keagamaan.",
        date: "5 Juli 2026",
        category: "Prestasi",
        image: "/images/units/mts/news/achievement.jpg",
    },
    {
        id: 3,
        title: "Penerimaan Peserta Didik Baru Tahun 2026",
        excerpt:
            "Pendaftaran peserta didik baru MTs NW Al Ikhlas Bagik Payung telah dibuka.",
        date: "1 Juli 2026",
        category: "PPDB",
        image: "/images/units/mts/news/ppdb.jpg",
    },
];

export default function MTSHome() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />

                <div className="absolute inset-0 opacity-[0.08]">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-size-[28px_28px]" />
                </div>

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-28">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-sm">
                            <Sparkles size={17} />
                            Madrasah Ibtidaiyah Unggul dan Islami
                        </div>

                        <h1 className="mt-6 max-w-4xl text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                            MTs NW Al Ikhlas
                            <span className="block text-emerald-300">
                                Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Membentuk generasi yang beriman, berilmu,
                            berprestasi, mandiri, dan berakhlakul karimah melalui
                            pendidikan yang berkualitas.
                        </p>

                        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                            <Link
                                to="/unit/mts/profil"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Profil
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/unit/mi01/ppdb"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-black text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                <GraduationCap size={18} />
                                Informasi PPDB
                            </Link>
                        </div>

                        <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-emerald-50">
                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} />
                                Pendidikan Islami
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} />
                                Guru Profesional
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2 size={18} />
                                Lingkungan Nyaman
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-24 w-24 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-sm" />
                        <div className="absolute -bottom-5 -right-5 h-32 w-32 rounded-full bg-emerald-400/20 blur-xl" />

                        <div className="relative overflow-hidden rounded-[32px] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/units/mts/hero.jpg"
                                alt="MTs NW Al Ikhlas Bagik Payung"
                                className="h-[430px] w-full rounded-3xl object-cover"
                            />

                            <div className="absolute bottom-7 left-7 right-7 rounded-2xl border border-white/20 bg-slate-950/60 p-5 backdrop-blur-md">
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-600 text-white">
                                        <School size={24} />
                                    </div>

                                    <div>
                                        <p className="font-black text-white">
                                            MI NW 01 Bagik Payung
                                        </p>

                                        <p className="mt-1 text-sm text-slate-200">
                                            Madrasah Ibtidaiyah
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* STATISTIK */}
            <section className="relative z-10 mx-auto -mt-8 max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-xl sm:grid-cols-2 lg:grid-cols-4">
                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.label}
                                className="border-b border-slate-100 p-6 last:border-b-0 sm:border-r sm:[&:nth-child(2)]:border-r-0 lg:border-b-0 lg:[&:nth-child(2)]:border-r lg:last:border-r-0"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                                        <Icon size={23} />
                                    </div>

                                    <div>
                                        <p className="text-2xl font-black text-slate-900">
                                            {item.value}
                                        </p>

                                        <p className="text-sm font-bold text-green-700">
                                            {item.label}
                                        </p>
                                    </div>
                                </div>

                                <p className="mt-3 text-xs leading-5 text-slate-500">
                                    {item.description}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* SAMBUTAN */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:px-8">
                <div className="relative">
                    <div className="overflow-hidden rounded-[32px] bg-slate-200 shadow-xl">
                        <img
                            src="/images/units/mts/headmaster.jpg"
                            alt="Kepala MTs NW Al Ikhlas Bagik Payung"
                            className="h-[500px] w-full object-cover"
                        />
                    </div>

                    <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-xl">
                        <p className="font-black text-slate-900">
                            Nama Kepala Madrasah, S.Pd.I
                        </p>

                        <p className="mt-1 text-sm font-bold text-green-700">
                            Kepala MTs NW Al Ikhlas Bagik Payung
                        </p>
                    </div>
                </div>

                <div className="pt-8 lg:pt-0">
                    <span className="text-sm font-black uppercase tracking-widest text-green-700">
                        Sambutan Kepala Madrasah
                    </span>

                    <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                        Selamat Datang di MTs NW Al Ikhlas Bagik Payung
                    </h2>

                    <p className="mt-6 leading-8 text-slate-600">
                        Selamat datang di website resmi MTs NW Al Ikhlas Bagik Payung.
                        Website ini menjadi sarana informasi, komunikasi, serta
                        dokumentasi berbagai kegiatan madrasah.
                    </p>

                    <p className="mt-4 leading-8 text-slate-600">
                        Kami berkomitmen menghadirkan pendidikan dasar yang
                        memadukan ilmu pengetahuan, nilai keislaman, pembentukan
                        karakter, serta pengembangan potensi setiap peserta
                        didik.
                    </p>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {[
                            "Pembelajaran aktif dan menyenangkan",
                            "Pembinaan karakter Islami",
                            "Pengembangan bakat siswa",
                            "Lingkungan belajar yang aman",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3 rounded-2xl bg-white p-4 shadow-sm"
                            >
                                <CheckCircle2
                                    size={20}
                                    className="mt-0.5 shrink-0 text-green-700"
                                />

                                <p className="text-sm font-bold leading-6 text-slate-700">
                                    {item}
                                </p>
                            </div>
                        ))}
                    </div>

                    <Link
                        to="/unit/mts/profil"
                        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-green-700 px-6 py-3.5 text-sm font-black text-white transition hover:bg-green-800"
                    >
                        Selengkapnya
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* PROGRAM UNGGULAN */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="text-sm font-black uppercase tracking-widest text-green-700">
                            Program Unggulan
                        </span>

                        <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                            Pendidikan untuk Membentuk Generasi Unggul
                        </h2>

                        <p className="mt-4 leading-7 text-slate-600">
                            Program pembelajaran dirancang untuk membangun
                            kemampuan akademik, keagamaan, karakter, dan
                            kreativitas peserta didik.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {programs.map((program, index) => {
                            const Icon = program.icon;

                            return (
                                <article
                                    key={program.title}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex items-start justify-between">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-700 text-white shadow-lg shadow-green-700/20">
                                            <Icon size={26} />
                                        </div>

                                        <span className="text-4xl font-black text-slate-100">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>

                                    <h3 className="mt-6 text-lg font-black text-slate-900">
                                        {program.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {program.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FASILITAS */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                    <div>
                        <span className="text-sm font-black uppercase tracking-widest text-green-700">
                            Fasilitas Madrasah
                        </span>

                        <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                            Lingkungan Belajar yang Nyaman
                        </h2>
                    </div>

                    <Link
                        to="/unit/mts/fasilitas"
                        className="inline-flex items-center gap-2 text-sm font-black text-green-700 hover:text-green-800"
                    >
                        Lihat Semua Fasilitas
                        <ArrowRight size={18} />
                    </Link>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                    {facilities.map((facility) => (
                        <article
                            key={facility.title}
                            className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={facility.image}
                                    alt={facility.title}
                                    className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                                />
                            </div>

                            <div className="p-6">
                                <h3 className="text-xl font-black text-slate-900">
                                    {facility.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {facility.description}
                                </p>
                            </div>
                        </article>
                    ))}
                </div>
            </section>

            {/* PRESTASI */}
            <section className="bg-linear-to-r from-green-900 to-emerald-700 py-20 text-white">
                <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr] lg:px-8">
                    <div>
                        <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                            <Award size={28} />
                        </div>

                        <h2 className="mt-6 text-3xl font-black sm:text-4xl">
                            Prestasi Siswa MTs NW Al Ikhlas
                        </h2>

                        <p className="mt-4 max-w-2xl leading-8 text-emerald-50">
                            Siswa MTs NW Al Ikhlas Bagik Payung terus menunjukkan
                            prestasi dalam bidang akademik, keagamaan,
                            olahraga, seni, dan keterampilan.
                        </p>

                        <Link
                            to="/unit/mts/prestasi"
                            className="mt-7 inline-flex items-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-green-800 transition hover:bg-green-50"
                        >
                            Lihat Prestasi
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                        {[
                            {
                                value: "12",
                                label: "Prestasi Akademik",
                            },
                            {
                                value: "10",
                                label: "Prestasi Keagamaan",
                            },
                            {
                                value: "8",
                                label: "Prestasi Olahraga",
                            },
                            {
                                value: "5",
                                label: "Prestasi Seni",
                            },
                        ].map((item) => (
                            <div
                                key={item.label}
                                className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-sm"
                            >
                                <p className="text-4xl font-black">
                                    {item.value}
                                </p>

                                <p className="mt-2 text-sm font-bold text-emerald-100">
                                    {item.label}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* BERITA */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
                        <div>
                            <span className="text-sm font-black uppercase tracking-widest text-green-700">
                                Informasi Terbaru
                            </span>

                            <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                                Berita dan Kegiatan Madrasah
                            </h2>
                        </div>

                        <Link
                            to="/unit/mts/berita"
                            className="inline-flex items-center gap-2 text-sm font-black text-green-700 hover:text-green-800"
                        >
                            Lihat Semua Berita
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-10 grid gap-6 md:grid-cols-3">
                        {latestNews.map((news) => (
                            <article
                                key={news.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={news.image}
                                        alt={news.title}
                                        className="h-56 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <span className="absolute left-4 top-4 rounded-full bg-green-700 px-3 py-1.5 text-xs font-black text-white">
                                        {news.category}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                                        <CalendarDays size={15} />
                                        {news.date}
                                    </div>

                                    <h3 className="mt-3 line-clamp-2 text-lg font-black leading-7 text-slate-900">
                                        {news.title}
                                    </h3>

                                    <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600">
                                        {news.excerpt}
                                    </p>

                                    <Link
                                        to={`/unit/mts/berita/${news.id}`}
                                        className="mt-5 inline-flex items-center gap-1 text-sm font-black text-green-700"
                                    >
                                        Baca Selengkapnya
                                        <ChevronRight size={17} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA PPDB */}
            <section className="px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[32px] bg-linear-to-r from-green-800 to-emerald-600 p-8 text-white shadow-xl md:flex-row md:items-center lg:p-12">
                    <div>
                        <p className="text-sm font-black uppercase tracking-widest text-emerald-200">
                            Pendaftaran Peserta Didik Baru
                        </p>

                        <h2 className="mt-3 text-3xl font-black">
                            Bergabung Bersama MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-3 max-w-2xl leading-7 text-emerald-50">
                            Daftarkan putra dan putri Anda untuk memperoleh
                            pendidikan dasar yang Islami, berkualitas, dan
                            berorientasi pada pembentukan karakter.
                        </p>
                    </div>

                    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                        <Link
                            to="/unit/mts/ppdb"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-green-800 transition hover:bg-green-50"
                        >
                            Daftar Sekarang
                            <ArrowRight size={18} />
                        </Link>

                        <a
                            href="https://wa.me/6281234567890"
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-black text-white transition hover:bg-white/20"
                        >
                            <MessageCircle size={18} />
                            Hubungi Kami
                        </a>
                    </div>
                </div>
            </section>

            {/* LOKASI */}
            <section className="border-t border-slate-200 bg-white py-12">
                <div className="mx-auto flex max-w-7xl flex-col justify-between gap-5 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                            <MapPin size={23} />
                        </div>

                        <div>
                            <p className="font-black text-slate-900">
                                MTs NW Al Ikhlas Bagik Payung
                            </p>

                            <p className="mt-1 text-sm leading-6 text-slate-500">
                                Bagik Payung, Kecamatan Suralaga, Kabupaten
                                Lombok Timur, Nusa Tenggara Barat
                            </p>
                        </div>
                    </div>

                    <Link
                        to="/unit/mi01/kontak"
                        className="inline-flex items-center gap-2 text-sm font-black text-green-700 hover:text-green-800"
                    >
                        Lihat Kontak
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}