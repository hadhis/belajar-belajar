// src/pages/unit/smk/smkProfile.tsx

import {
    ArrowLeft,
    ArrowRight,
    Award,
    Baby,
    BookOpen,
    Building2,
    CalendarDays,
    CheckCircle2,
    Eye,
    GraduationCap,
    Heart,
    Mail,
    MapPin,
    Phone,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    Target,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const schoolIdentity = [
    {
        id: 1,
        label: "Nama Satuan Pendidikan",
        value: "SMK NW Bagik Payung",
        icon: School,
    },
    {
        id: 2,
        label: "Naungan",
        value: "YPP Al Ikhlas NW Bagik Payung",
        icon: Building2,
    },
    {
        id: 3,
        label: "Jenjang Pendidikan",
        value: "Raudhatul Athfal",
        icon: GraduationCap,
    },
    {
        id: 4,
        label: "Status Sekolah",
        value: "Swasta",
        icon: ShieldCheck,
    },
    {
        id: 5,
        label: "Akreditasi",
        value: "Terakreditasi",
        icon: Award,
    },
    {
        id: 6,
        label: "Tahun Berdiri",
        value: "2005",
        icon: CalendarDays,
    },
];

const missions = [
    "Menyelenggarakan pendidikan anak usia dini yang islami, aktif, kreatif, efektif, dan menyenangkan.",
    "Membiasakan peserta didik melaksanakan nilai-nilai keislaman dalam kehidupan sehari-hari.",
    "Mengembangkan kemampuan bahasa, kognitif, sosial, emosional, seni, dan motorik anak.",
    "Menumbuhkan sikap mandiri, disiplin, percaya diri, bertanggung jawab, dan peduli terhadap lingkungan.",
    "Mengembangkan potensi, minat, bakat, serta kreativitas setiap peserta didik.",
    "Membangun kerja sama yang baik antara sekolah, orang tua, yayasan, dan masyarakat.",
];

const advantages = [
    {
        id: 1,
        title: "Pendidikan Islami",
        description:
            "Pembiasaan doa harian, hafalan surah pendek, praktik ibadah, dan penanaman akhlak mulia.",
        icon: BookOpen,
    },
    {
        id: 2,
        title: "Ramah Anak",
        description:
            "Lingkungan belajar yang aman, nyaman, penuh kasih sayang, dan menghargai karakter setiap anak.",
        icon: Heart,
    },
    {
        id: 3,
        title: "Belajar Sambil Bermain",
        description:
            "Pembelajaran dirancang melalui permainan edukatif yang aktif, kreatif, dan menyenangkan.",
        icon: Baby,
    },
    {
        id: 4,
        title: "Guru Berpengalaman",
        description:
            "Peserta didik dibimbing oleh tenaga pendidik yang sabar, kompeten, dan memahami perkembangan anak.",
        icon: GraduationCap,
    },
    {
        id: 5,
        title: "Pengembangan Karakter",
        description:
            "Menanamkan nilai disiplin, mandiri, bertanggung jawab, percaya diri, dan saling menghormati.",
        icon: ShieldCheck,
    },
    {
        id: 6,
        title: "Kreativitas Anak",
        description:
            "Mendorong perkembangan seni, keterampilan, imajinasi, serta kemampuan berekspresi anak.",
        icon: Sparkles,
    },
];

const facilities = [
    {
        id: 1,
        title: "Ruang Kelas",
        description:
            "Ruang pembelajaran yang bersih, terang, nyaman, dan ramah anak.",
        image: "/images/unit/smk/fasilitas-kelas.jpg",
    },
    {
        id: 2,
        title: "Area Bermain",
        description:
            "Area bermain edukatif untuk mendukung perkembangan motorik dan sosial anak.",
        image: "/images/unit/smk/fasilitas-bermain.jpg",
    },
    {
        id: 3,
        title: "Media Pembelajaran",
        description:
            "Peralatan dan media pembelajaran yang menarik serta sesuai usia peserta didik.",
        image: "/images/unit/smk/fasilitas-media.jpg",
    },
];

const statistics = [
    {
        id: 1,
        value: "120+",
        label: "Peserta Didik",
        icon: Users,
    },
    {
        id: 2,
        value: "12",
        label: "Guru dan Tenaga Pendidik",
        icon: GraduationCap,
    },
    {
        id: 3,
        value: "6",
        label: "Ruang Belajar",
        icon: School,
    },
    {
        id: 4,
        value: "15+",
        label: "Program Kegiatan",
        icon: Sparkles,
    },
];

export default function SMKProfile() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[610px] max-w-7xl items-center gap-12 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/smk"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda SMK NW
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <School size={17} />
                            Profil Satuan Pendidikan
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Profil SMK NW
                            <span className="block text-emerald-200">
                                Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Mengenal lebih dekat satuan pendidikan anak usia
                            dini yang berkomitmen membentuk generasi islami,
                            cerdas, mandiri, kreatif, dan berakhlak mulia.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4">
                            <a
                                href="#identitas-ra"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Profil Lengkap
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                to="/ppdb"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Informasi PPDB
                            </Link>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/unit/smk/profil-ra.jpg"
                                alt="Gedung dan kegiatan SMK NW Bagik Payung"
                                className="h-[390px] w-full rounded-[2rem] object-cover sm:h-[450px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Star size={27} fill="currentColor" />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Status
                                    </p>
                                    <p className="font-black">
                                        Terakreditasi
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
                            to="/unit/smk"
                            className="transition hover:text-green-700"
                        >
                            SMK NW
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Profil
                        </span>
                    </div>
                </div>
            </section>

            {/* INTRODUCTION */}
            <section
                id="identitas-ra"
                className="scroll-mt-24 px-6 py-20 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Building2 size={17} />
                            Tentang Kami
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight tracking-tight text-slate-900 sm:text-4xl">
                            Pendidikan Anak Usia Dini Berbasis Nilai Keislaman
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            SMK NW Bagik Payung merupakan satuan pendidikan anak
                            usia dini di bawah naungan Yayasan Pondok Pesantren
                            Al Ikhlas Nahdlatul Wathan Bagik Payung.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            SMK NW Bagik Payung hadir sebagai lembaga pendidikan
                            yang memberikan pengalaman belajar awal secara
                            aman, menyenangkan, aktif, kreatif, dan berlandaskan
                            nilai-nilai keislaman.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Setiap kegiatan pembelajaran dirancang sesuai tahap
                            perkembangan anak, meliputi nilai agama dan moral,
                            bahasa, kognitif, fisik motorik, sosial emosional,
                            serta seni.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Pembelajaran aktif dan menyenangkan",
                                "Pembiasaan ibadah sejak dini",
                                "Pengembangan minat dan bakat",
                                "Lingkungan aman dan ramah anak",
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

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/smk/tentang-ra.jpg"
                                alt="Kegiatan pembelajaran SMK NW Bagik Payung"
                                className="h-[520px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -left-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:left-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Heart size={24} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Belajar dengan Bahagia
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Setiap anak didampingi untuk tumbuh dan
                                        berkembang sesuai potensinya.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SCHOOL IDENTITY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <School size={17} />
                            Identitas Sekolah
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Data Umum SMK NW Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Informasi dasar mengenai satuan pendidikan SMK NW
                            Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {schoolIdentity.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                        <Icon size={25} />
                                    </div>

                                    <p className="mt-5 text-sm font-semibold text-slate-500">
                                        {item.label}
                                    </p>

                                    <h3 className="mt-2 text-lg font-black text-slate-900">
                                        {item.value}
                                    </h3>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* HISTORY */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="min-h-[500px]">
                        <img
                            src="/images/unit/smk/sejarah-ra.jpg"
                            alt="Sejarah SMK NW Bagik Payung"
                            className="h-full min-h-[500px] w-full object-cover"
                        />
                    </div>

                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <CalendarDays size={17} />
                            Sejarah Singkat
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Tumbuh Bersama Masyarakat dalam Mendidik Generasi
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            SMK NW Bagik Payung didirikan sebagai bentuk
                            kepedulian Yayasan Pondok Pesantren Al Ikhlas
                            Nahdlatul Wathan terhadap pentingnya pendidikan
                            anak usia dini.
                        </p>

                        <p className="mt-4 leading-8 text-emerald-100">
                            Sejak awal berdiri, SMK NW Bagik Payung berkomitmen
                            memberikan pendidikan yang memadukan pembelajaran
                            umum dengan pembiasaan nilai agama dan akhlak.
                        </p>

                        <p className="mt-4 leading-8 text-emerald-100">
                            Dengan dukungan yayasan, guru, orang tua, dan
                            masyarakat, SMK NW terus berupaya meningkatkan
                            kualitas pembelajaran, sarana pendidikan, serta
                            pelayanan terhadap peserta didik.
                        </p>

                        <div className="mt-8 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
                            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-emerald-200">
                                <Award size={25} />
                            </div>

                            <div>
                                <p className="text-sm text-emerald-200">
                                    Perjalanan Pendidikan
                                </p>

                                <p className="mt-1 font-black">
                                    Terus berkembang dan meningkatkan mutu
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* VISION AND MISSION */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Target size={17} />
                            Arah Pendidikan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Visi dan Misi SMK NW Bagik Payung
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
                        {/* Vision */}
                        <article className="relative overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-800 to-emerald-600 p-8 text-white shadow-xl sm:p-10">
                            <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-white/10 blur-2xl" />

                            <div className="relative">
                                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                                    <Eye size={30} />
                                </div>

                                <p className="mt-8 text-sm font-bold uppercase tracking-[0.25em] text-emerald-200">
                                    Visi
                                </p>

                                <h3 className="mt-4 text-2xl font-black leading-relaxed sm:text-3xl">
                                    “Terwujudnya generasi islami yang cerdas,
                                    mandiri, kreatif, sehat, percaya diri, dan
                                    berakhlak mulia.”
                                </h3>
                            </div>
                        </article>

                        {/* Mission */}
                        <article className="rounded-[2.5rem] border border-slate-200 bg-slate-50 p-8 sm:p-10">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Target size={27} />
                                </div>

                                <div>
                                    <p className="text-sm font-semibold text-green-700">
                                        Langkah Mewujudkan Visi
                                    </p>

                                    <h3 className="text-2xl font-black text-slate-900">
                                        Misi SMK NW
                                    </h3>
                                </div>
                            </div>

                            <div className="mt-8 space-y-4">
                                {missions.map((mission, index) => (
                                    <div
                                        key={mission}
                                        className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-white p-4"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-green-100 text-sm font-black text-green-700">
                                            {index + 1}
                                        </div>

                                        <p className="leading-7 text-slate-600">
                                            {mission}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* ADVANTAGES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Star size={17} />
                            Keunggulan Kami
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Alasan Memilih SMK NW Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Lingkungan pendidikan yang mendukung perkembangan
                            anak secara menyeluruh.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {advantages.map((advantage) => {
                            const Icon = advantage.icon;

                            return (
                                <article
                                    key={advantage.id}
                                    className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {advantage.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {advantage.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="bg-white px-6 py-20 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statistics.map((item) => {
                        const Icon = item.icon;

                        return (
                            <article
                                key={item.id}
                                className="rounded-3xl border border-slate-200 bg-slate-50 p-7 text-center transition hover:border-green-200 hover:bg-green-50"
                            >
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Icon size={27} />
                                </div>

                                <p className="mt-5 text-3xl font-black text-slate-900">
                                    {item.value}
                                </p>

                                <p className="mt-2 text-sm font-semibold text-slate-500">
                                    {item.label}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* FACILITIES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <Building2 size={17} />
                                Sarana Pendidikan
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Fasilitas SMK NW Bagik Payung
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Fasilitas pendidikan yang mendukung kegiatan
                                belajar, bermain, dan pengembangan kreativitas.
                            </p>
                        </div>

                        <Link
                            to="/unit/smk/fasilitas"
                            className="inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Lihat Semua Fasilitas
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {facilities.map((facility) => (
                            <article
                                key={facility.id}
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
                </div>
            </section>

            {/* CONTACT */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-50 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="p-8 sm:p-12 lg:p-14">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Phone size={17} />
                            Informasi Kontak
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900">
                            Hubungi SMK NW Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Hubungi kami untuk mendapatkan informasi lebih
                            lanjut mengenai profil sekolah, program pendidikan,
                            dan penerimaan peserta didik baru.
                        </p>

                        <div className="mt-9 space-y-4">
                            <div className="flex items-start gap-4 rounded-2xl bg-white p-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Alamat
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Bagik Payung, Kecamatan Suralaga,
                                        Kabupaten Lombok Timur, Nusa Tenggara
                                        Barat
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-2xl bg-white p-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                    <Phone size={21} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Telepon
                                    </p>

                                    <p className="mt-1 text-sm text-slate-600">
                                        08xx-xxxx-xxxx
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4 rounded-2xl bg-white p-5">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                    <Mail size={21} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Email
                                    </p>

                                    <p className="mt-1 text-sm text-slate-600">
                                        info@ranwbagikpayung.sch.id
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="min-h-[500px]">
                        <img
                            src="/images/unit/smk/lokasi-ra.jpg"
                            alt="Lokasi SMK NW Bagik Payung"
                            className="h-full min-h-[500px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-6 pb-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-green-800 via-emerald-700 to-green-600 px-7 py-14 text-white shadow-2xl sm:px-12 lg:px-16">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="font-bold text-emerald-200">
                                Penerimaan Peserta Didik Baru
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Bergabung Bersama SMK NW Bagik Payung
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Berikan pendidikan awal yang islami,
                                menyenangkan, dan bermakna bagi putra-putri
                                Anda.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <Link
                                to="/ppdb"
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