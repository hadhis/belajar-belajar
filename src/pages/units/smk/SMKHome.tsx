// src/pages/unit/smk/smkHome.tsx

import {
    ArrowRight,
    Baby,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Heart,
    MapPin,
    Phone,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
    {
        id: 1,
        value: "120+",
        label: "Peserta Didik",
        icon: Users,
    },
    {
        id: 2,
        value: "12",
        label: "Guru & Tenaga Pendidik",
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

const programs = [
    {
        id: 1,
        title: "Tahfiz dan Doa Harian",
        description:
            "Membiasakan peserta didik membaca, menghafal surah pendek, serta doa-doa harian.",
        icon: BookOpen,
    },
    {
        id: 2,
        title: "Pembentukan Karakter",
        description:
            "Menanamkan nilai akhlak, kedisiplinan, kemandirian, tanggung jawab, dan kepedulian.",
        icon: Heart,
    },
    {
        id: 3,
        title: "Belajar Sambil Bermain",
        description:
            "Pembelajaran aktif, kreatif, dan menyenangkan sesuai perkembangan anak usia dini.",
        icon: Baby,
    },
    {
        id: 4,
        title: "Pengembangan Kreativitas",
        description:
            "Kegiatan menggambar, mewarnai, seni, permainan edukatif, dan keterampilan motorik.",
        icon: Sparkles,
    },
];

const facilities = [
    "Ruang kelas nyaman dan ramah anak",
    "Area bermain dalam dan luar ruangan",
    "Media pembelajaran edukatif",
    "Perpustakaan mini anak",
    "Lingkungan aman dan religius",
    "Pendampingan guru berpengalaman",
];

const activities = [
    {
        id: 1,
        title: "Praktik Ibadah",
        category: "Keagamaan",
        description:
            "Mengenalkan tata cara wudu, salat, doa, dan kebiasaan islami sejak dini.",
        image: "/images/unit/smk/kegiatan-ibadah.jpg",
    },
    {
        id: 2,
        title: "Kegiatan Kreativitas Anak",
        category: "Keterampilan",
        description:
            "Mengembangkan kreativitas melalui kegiatan seni, mewarnai, dan kerajinan tangan.",
        image: "/images/unit/smk/kegiatan-kreativitas.jpg",
    },
    {
        id: 3,
        title: "Belajar di Luar Kelas",
        category: "Pembelajaran",
        description:
            "Memberikan pengalaman belajar langsung melalui lingkungan dan kegiatan eksplorasi.",
        image: "/images/unit/smk/kegiatan-outdoor.jpg",
    },
];

export default function SMKHome() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                {/* Decorative background */}
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-20 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
                    {/* Hero content */}
                    <div>
                        <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Sparkles size={17} />
                            Unit Pendidikan Anak Usia Dini
                        </div>

                        <h1 className="max-w-3xl text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            SMK NW
                            <span className="block text-emerald-200">
                                Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Membentuk generasi islami yang cerdas, mandiri,
                            kreatif, berakhlak mulia, dan siap melanjutkan ke
                            jenjang pendidikan berikutnya.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <Link
                                to="/ppdb"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Daftar Sekarang
                                <ArrowRight size={19} />
                            </Link>

                            <a
                                href="#profil-ra"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Lihat Profil SMK NW
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Lingkungan Islami
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Guru Ramah Anak
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Pembelajaran Aktif
                            </div>
                        </div>
                    </div>

                    {/* Hero image */}
                    <div className="relative">
                        <div className="absolute -left-5 top-12 hidden rounded-2xl border border-white/20 bg-white/10 p-4 shadow-xl backdrop-blur-xl sm:block">
                            <div className="flex items-center gap-3">
                                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-400 text-amber-950">
                                    <Star size={22} fill="currentColor" />
                                </div>

                                <div>
                                    <p className="text-xs text-emerald-100">
                                        Akreditasi
                                    </p>
                                    <p className="font-black">Terakreditasi</p>
                                </div>
                            </div>
                        </div>

                        <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/unit/smk/hero-ra.jpg"
                                alt="Kegiatan peserta didik SMK NW Bagik Payung"
                                className="h-[430px] w-full rounded-[2rem] object-cover sm:h-[510px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 right-3 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:right-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <ShieldCheck size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Pendidikan
                                    </p>
                                    <p className="font-black">
                                        Aman & Ramah Anak
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute inset-x-0 bottom-0 h-16 bg-linear-to-t from-slate-50 to-transparent" />
            </section>

            {/* STATS */}
            <section className="relative z-10 -mt-8 px-6 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-xl sm:grid-cols-2 lg:grid-cols-4">
                    {stats.map((item) => {
                        const Icon = item.icon;

                        return (
                            <div
                                key={item.id}
                                className="flex items-center gap-4 rounded-2xl p-4 transition hover:bg-green-50"
                            >
                                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Icon size={27} />
                                </div>

                                <div>
                                    <p className="text-2xl font-black text-slate-900">
                                        {item.value}
                                    </p>
                                    <p className="text-sm text-slate-500">
                                        {item.label}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

            {/* PROFILE */}
            <section
                id="profil-ra"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/smk/profil-ra.jpg"
                                alt="Profil SMK NW Bagik Payung"
                                className="h-[500px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-7 -right-3 max-w-xs rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:right-7">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                                    <Heart size={24} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Tumbuh dengan Bahagia
                                    </p>
                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Mendampingi setiap anak belajar sesuai
                                        tahap perkembangannya.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <School size={17} />
                            Profil SMK NW
                        </span>

                        <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl">
                            Pendidikan Awal untuk Membentuk Generasi Islami
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            SMK NW Bagik Payung merupakan unit pendidikan anak
                            usia dini di bawah naungan Yayasan Pondok Pesantren
                            Al Ikhlas Nahdlatul Wathan Bagik Payung.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Proses pembelajaran dirancang secara aktif,
                            menyenangkan, dan berpusat pada anak dengan
                            memadukan pendidikan agama, karakter, kreativitas,
                            sosial, bahasa, serta kemampuan motorik.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Pembelajaran berpusat pada anak",
                                "Pembiasaan nilai keislaman",
                                "Pengembangan minat dan bakat",
                                "Komunikasi aktif dengan orang tua",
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

                        <Link
                            to="/unit/smk/profil"
                            className="mt-9 inline-flex items-center gap-2 rounded-2xl bg-green-700 px-6 py-3.5 font-bold text-white shadow-lg transition hover:bg-green-800"
                        >
                            Selengkapnya
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* PROGRAMS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Sparkles size={17} />
                            Program Unggulan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Program Pendidikan yang Menyenangkan dan Bermakna
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Setiap kegiatan dirancang untuk membantu tumbuh
                            kembang anak secara spiritual, intelektual, sosial,
                            emosional, dan fisik.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {programs.map((program) => {
                            const Icon = program.icon;

                            return (
                                <article
                                    key={program.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {program.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {program.description}
                                    </p>

                                    <Link
                                        to="/unit/smk/program"
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700"
                                    >
                                        Lihat Program
                                        <ArrowRight size={16} />
                                    </Link>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FACILITIES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 to-emerald-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <ShieldCheck size={17} />
                            Fasilitas Pendidikan
                        </span>

                        <h2 className="mt-6 text-3xl font-black sm:text-4xl">
                            Lingkungan Belajar Aman, Nyaman, dan Ramah Anak
                        </h2>

                        <p className="mt-5 leading-8 text-emerald-100">
                            Fasilitas SMK NW disiapkan untuk mendukung proses
                            belajar, bermain, berinteraksi, serta mengembangkan
                            kreativitas peserta didik.
                        </p>

                        <div className="mt-9 grid gap-4">
                            {facilities.map((facility) => (
                                <div
                                    key={facility}
                                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 backdrop-blur-sm"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="shrink-0 text-emerald-300"
                                    />
                                    <span className="font-semibold">
                                        {facility}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[460px]">
                        <img
                            src="/images/unit/smk/fasilitas-ra.jpg"
                            alt="Fasilitas SMK NW Bagik Payung"
                            className="h-full min-h-[460px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* HEADMASTER */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-12 rounded-[2.5rem] border border-slate-200 bg-slate-50 p-6 sm:p-10 lg:grid-cols-[0.75fr_1.25fr] lg:p-14">
                    <div className="overflow-hidden rounded-[2rem]">
                        <img
                            src="/images/unit/smk/kepala-ra.jpg"
                            alt="Kepala SMK NW Bagik Payung"
                            className="h-[430px] w-full object-cover"
                        />
                    </div>

                    <div>
                        <span className="inline-flex rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            Sambutan Kepala RA
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900">
                            Selamat Datang di SMK NW Bagik Payung
                        </h2>

                        <blockquote className="mt-6 border-l-4 border-green-600 pl-6 text-lg leading-9 text-slate-600">
                            “Kami berkomitmen menciptakan lingkungan belajar
                            yang aman, menyenangkan, religius, dan penuh kasih
                            sayang agar setiap anak dapat tumbuh serta
                            berkembang secara optimal.”
                        </blockquote>

                        <div className="mt-8">
                            <p className="text-lg font-black text-slate-900">
                                Nama Kepala RA
                            </p>
                            <p className="mt-1 text-sm font-semibold text-green-700">
                                Kepala SMK NW Bagik Payung
                            </p>
                        </div>

                        <Link
                            to="/unit/smk/sambutan"
                            className="mt-8 inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Baca Sambutan Lengkap
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* ACTIVITIES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <CalendarDays size={17} />
                                Kegiatan Terbaru
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Aktivitas Peserta Didik
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Dokumentasi kegiatan pembelajaran dan
                                pengembangan karakter peserta didik SMK NW.
                            </p>
                        </div>

                        <Link
                            to="/unit/smk/kegiatan"
                            className="inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Lihat Semua Kegiatan
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {activities.map((activity) => (
                            <article
                                key={activity.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={activity.image}
                                        alt={activity.title}
                                        className="h-60 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-6">
                                    <span className="inline-flex rounded-full bg-green-100 px-3 py-1 text-xs font-bold text-green-700">
                                        {activity.category}
                                    </span>

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        {activity.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {activity.description}
                                    </p>
                                </div>
                            </article>
                        ))}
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
                                Mari Bergabung Bersama Keluarga Besar SMK NW
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Berikan pengalaman pendidikan awal yang
                                menyenangkan, religius, dan bermakna untuk
                                putra-putri Anda.
                            </p>

                            <div className="mt-6 flex flex-wrap gap-5 text-sm text-emerald-50">
                                <div className="flex items-center gap-2">
                                    <Phone size={17} />
                                    08xx-xxxx-xxxx
                                </div>

                                <div className="flex items-center gap-2">
                                    <MapPin size={17} />
                                    Bagik Payung, Lombok Timur
                                </div>
                            </div>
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