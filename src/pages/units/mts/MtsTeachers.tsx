// src/pages/unit/mts/RATeachers.tsx

import {
    ArrowLeft,
    ArrowRight,
    Award,
    BookOpen,
    BriefcaseBusiness,
    CheckCircle2,
    GraduationCap,
    Mail,
    Phone,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    UserRound,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Teacher {
    id: number;
    name: string;
    position: string;
    education: string;
    experience: string;
    expertise: string[];
    image: string;
    email?: string;
    phone?: string;
}

const teachers: Teacher[] = [
    {
        id: 1,
        name: "Sadri, S.Pd",
        position: "Kepala MTs NW Al Ikhlas",
        education: "S1 Pendidikan Madrasah Ibtidaiyah",
        experience: "12 Tahun Pengalaman",
        expertise: [
            "Manajemen Pendidikan",
            "Pendidikan Madrasah Ibtidaiyah",
            "Pengembangan Kurikulum",
        ],
        image: "/images/unit/mts/teachers/kepala-ra.jpg",
        email: "kepalami01@minwbagikpayung.sch.id",
        phone: "08xx-xxxx-xxxx",
    },
    {
        id: 2,
        name: "Nama Guru 01",
        position: "Guru Kelompok A",
        education: "S1 Pendidikan Anak Usia Dini",
        experience: "8 Tahun Pengalaman",
        expertise: [
            "Perkembangan Anak",
            "Pembelajaran Kreatif",
            "Seni Anak",
        ],
        image: "/images/unit/mts/teachers/guru-01.jpg",
    },
    {
        id: 3,
        name: "Nama Guru 02",
        position: "Guru Kelompok A",
        education: "S1 Pendidikan Guru",
        experience: "7 Tahun Pengalaman",
        expertise: [
            "Literasi Dasar",
            "Pembelajaran Islami",
            "Motorik Anak",
        ],
        image: "/images/unit/mts/teachers/guru-02.jpg",
    },
    {
        id: 4,
        name: "Nama Guru 03",
        position: "Guru Kelompok B",
        education: "S1 Pendidikan",
        experience: "9 Tahun Pengalaman",
        expertise: [
            "Numerasi Dasar",
            "Pengembangan Karakter",
            "Pembelajaran Aktif",
        ],
        image: "/images/unit/mts/teachers/guru-03.jpg",
    },
    {
        id: 5,
        name: "Nama Guru 04",
        position: "Guru Kelompok B",
        education: "S1 Pendidikan Islam",
        experience: "6 Tahun Pengalaman",
        expertise: [
            "Tahfiz Anak",
            "Doa Harian",
            "Pembiasaan Ibadah",
        ],
        image: "/images/unit/mts/teachers/guru-04.jpg",
    },
    {
        id: 6,
        name: "Nama Guru 05",
        position: "Guru Pendamping",
        education: "S1 Pendidikan",
        experience: "5 Tahun Pengalaman",
        expertise: [
            "Pendampingan Anak",
            "Permainan Edukatif",
            "Kreativitas Anak",
        ],
        image: "/images/unit/mts/teachers/guru-05.jpg",
    },
];

const staff = [
    {
        id: 1,
        name: "Nama Tenaga Administrasi",
        position: "Tenaga Administrasi",
        description:
            "Mengelola administrasi sekolah, data peserta didik, dan pelayanan informasi.",
        image: "/images/unit/mts/teachers/staf-administrasi.jpg",
    },
    {
        id: 2,
        name: "Nama Operator Sekolah",
        position: "Operator Sekolah",
        description:
            "Mengelola data digital sekolah dan sistem informasi pendidikan.",
        image: "/images/unit/mts/teachers/operator.jpg",
    },
    {
        id: 3,
        name: "Nama Tenaga Kebersihan",
        position: "Tenaga Kebersihan",
        description:
            "Menjaga kebersihan dan kenyamanan lingkungan sekolah setiap hari.",
        image: "/images/unit/mts/teachers/kebersihan.jpg",
    },
];

const statistics = [
    {
        id: 1,
        value: "1",
        label: "Kepala MTs NW Al Ikhlas",
        icon: School,
    },
    {
        id: 2,
        value: "8",
        label: "Guru Kelas",
        icon: GraduationCap,
    },
    {
        id: 3,
        value: "3",
        label: "Tenaga Kependidikan",
        icon: BriefcaseBusiness,
    },
    {
        id: 4,
        value: "100%",
        label: "Berkomitmen",
        icon: ShieldCheck,
    },
];

const commitments = [
    {
        id: 1,
        title: "Profesional",
        description:
            "Menjalankan tugas pendidikan dengan disiplin, tanggung jawab, dan kompetensi yang terus ditingkatkan.",
        icon: Award,
    },
    {
        id: 2,
        title: "Ramah Anak",
        description:
            "Mendampingi peserta didik dengan sabar, penuh perhatian, dan menghargai karakter setiap anak.",
        icon: UserRound,
    },
    {
        id: 3,
        title: "Pembelajaran Kreatif",
        description:
            "Mengembangkan pembelajaran aktif melalui permainan, cerita, seni, dan kegiatan eksploratif.",
        icon: Sparkles,
    },
    {
        id: 4,
        title: "Keteladanan Islami",
        description:
            "Memberikan contoh dalam sikap, ucapan, ibadah, kedisiplinan, dan akhlak mulia.",
        icon: BookOpen,
    },
];

export default function MTSTeachers() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-28 top-16 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[620px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mts"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Users size={17} />
                            Guru dan Tenaga Kependidikan
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Pendidik Hebat untuk
                            <span className="block text-emerald-200">
                                Generasi Masa Depan
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Mengenal guru dan tenaga kependidikan MTs NW Al Ikhlas Bagik
                            Payung yang mendampingi peserta didik dengan penuh
                            kasih sayang, keteladanan, dan profesionalitas.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#daftar-guru"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Daftar Guru
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                to="/unit/mts/profil"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Profil MTs NW Al Ikhlas
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Guru Berpengalaman
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Ramah Anak
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Berbasis Nilai Islami
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] border border-white/20 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/unit/mts/teachers/hero-teachers.jpg"
                                alt="Guru MTs NW Al Ikhlas Bagik Payung"
                                className="h-[390px] w-full rounded-[2rem] object-cover sm:h-[460px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <GraduationCap size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Tim Pendidik
                                    </p>
                                    <p className="font-black">
                                        Profesional dan Peduli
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
                            MTs NW Al Ikhlas
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Guru dan Tenaga Kependidikan
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statistics.map((item) => {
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
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/mts/teachers/kegiatan-guru.jpg"
                                alt="Kegiatan guru MTs NW Al Ikhlas Bagik Payung"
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
                                        Mengajar dengan Hati
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Mendampingi setiap anak untuk tumbuh,
                                        belajar, dan berkembang dengan bahagia.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <GraduationCap size={17} />
                            Tim Pendidik MTs NW Al Ikhlas
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Mendampingi Anak dengan Kasih Sayang dan
                            Keteladanan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Guru MTs NW Al Ikhlas Bagik Payung memiliki peran penting dalam
                            membimbing peserta didik pada masa awal pertumbuhan
                            dan perkembangannya.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Selain mengembangkan kemampuan akademik dasar, guru
                            juga membiasakan nilai keislaman, kemandirian,
                            kedisiplinan, kepedulian, kreativitas, dan rasa
                            percaya diri.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Setiap guru berupaya menciptakan pembelajaran yang
                            aktif, menyenangkan, aman, dan sesuai dengan tahap
                            perkembangan setiap anak.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Memahami perkembangan anak",
                                "Menggunakan metode kreatif",
                                "Memberikan pendampingan individual",
                                "Membangun komunikasi dengan orang tua",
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

            {/* HEADMASTER */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <School size={17} />
                            Pimpinan Satuan Pendidikan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Kepala MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Memimpin, mengarahkan, dan mengembangkan layanan
                            pendidikan yang berkualitas serta ramah anak.
                        </p>
                    </div>

                    <article className="mt-14 grid overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-[0.75fr_1.25fr]">
                        <div className="min-h-[500px]">
                            <img
                                src={teachers[0].image}
                                alt={teachers[0].name}
                                className="h-full min-h-[500px] w-full object-cover"
                            />
                        </div>

                        <div className="relative p-8 sm:p-12 lg:p-16">
                            <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-3xl" />

                            <div className="relative">
                                <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-100 backdrop-blur-sm">
                                    <Award size={17} />
                                    Kepala MTs NW Al Ikhlas
                                </div>

                                <h3 className="mt-6 text-3xl font-black sm:text-4xl">
                                    {teachers[0].name}
                                </h3>

                                <p className="mt-2 font-bold text-emerald-200">
                                    {teachers[0].position}
                                </p>

                                <blockquote className="mt-8 border-l-4 border-emerald-300 pl-6 text-lg leading-9 text-emerald-50">
                                    “Pendidikan anak usia dini bukan hanya
                                    mengajarkan pengetahuan, tetapi membangun
                                    karakter, kebiasaan baik, dan rasa percaya
                                    diri sebagai dasar masa depan anak.”
                                </blockquote>

                                <div className="mt-9 grid gap-4 sm:grid-cols-2">
                                    <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                        <p className="text-sm text-emerald-200">
                                            Pendidikan
                                        </p>

                                        <p className="mt-2 font-bold">
                                            {teachers[0].education}
                                        </p>
                                    </div>

                                    <div className="rounded-2xl border border-white/10 bg-white/10 p-5">
                                        <p className="text-sm text-emerald-200">
                                            Pengalaman
                                        </p>

                                        <p className="mt-2 font-bold">
                                            {teachers[0].experience}
                                        </p>
                                    </div>
                                </div>

                                <div className="mt-7 flex flex-wrap gap-3">
                                    {teachers[0].expertise.map((item) => (
                                        <span
                                            key={item}
                                            className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-emerald-50"
                                        >
                                            {item}
                                        </span>
                                    ))}
                                </div>

                                <div className="mt-9 flex flex-wrap gap-4">
                                    {teachers[0].email && (
                                        <a
                                            href={`mailto:${teachers[0].email}`}
                                            className="inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 font-bold text-green-800 transition hover:bg-emerald-50"
                                        >
                                            <Mail size={18} />
                                            Kirim Email
                                        </a>
                                    )}

                                    {teachers[0].phone && (
                                        <a
                                            href={`tel:${teachers[0].phone}`}
                                            className="inline-flex items-center gap-2 rounded-2xl border border-white/20 bg-white/10 px-5 py-3 font-bold text-white transition hover:bg-white/20"
                                        >
                                            <Phone size={18} />
                                            Hubungi
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    </article>
                </div>
            </section>

            {/* TEACHER LIST */}
            <section
                id="daftar-guru"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Users size={17} />
                            Guru Kelas
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Guru MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Tim guru yang membimbing peserta didik melalui
                            pembelajaran aktif, kreatif, menyenangkan, dan
                            berlandaskan nilai keislaman.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                        {teachers.slice(1).map((teacher) => (
                            <article
                                key={teacher.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={teacher.image}
                                        alt={teacher.name}
                                        className="h-80 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950/80 to-transparent" />

                                    <div className="absolute bottom-5 left-5 right-5">
                                        <span className="inline-flex rounded-full bg-green-600 px-3 py-1.5 text-xs font-bold text-white">
                                            {teacher.position}
                                        </span>

                                        <h3 className="mt-3 text-2xl font-black text-white">
                                            {teacher.name}
                                        </h3>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="space-y-4">
                                        <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700">
                                                <GraduationCap size={20} />
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                                    Pendidikan
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-slate-700">
                                                    {teacher.education}
                                                </p>
                                            </div>
                                        </div>

                                        <div className="flex items-start gap-3">
                                            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                                                <Award size={20} />
                                            </div>

                                            <div>
                                                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                                                    Pengalaman
                                                </p>

                                                <p className="mt-1 text-sm font-bold text-slate-700">
                                                    {teacher.experience}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="mt-6 border-t border-slate-100 pt-5">
                                        <p className="text-sm font-black text-slate-900">
                                            Bidang Keahlian
                                        </p>

                                        <div className="mt-3 flex flex-wrap gap-2">
                                            {teacher.expertise.map((item) => (
                                                <span
                                                    key={item}
                                                    className="rounded-full bg-green-50 px-3 py-1.5 text-xs font-semibold text-green-700"
                                                >
                                                    {item}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* STAFF */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                                <BriefcaseBusiness size={17} />
                                Tenaga Kependidikan
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Tim Pendukung Layanan Pendidikan
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Tenaga kependidikan yang mendukung kelancaran
                                administrasi, pengelolaan data, kebersihan, dan
                                kenyamanan lingkungan sekolah.
                            </p>
                        </div>
                    </div>

                    <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
                        {staff.map((item) => (
                            <article
                                key={item.id}
                                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.name}
                                        className="h-72 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="flex flex-1 flex-col p-6">
                                    <span className="inline-flex w-fit rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                                        {item.position}
                                    </span>

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        {item.name}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* COMMITMENT */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <ShieldCheck size={17} />
                            Komitmen Pendidik
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Nilai yang Menjadi Dasar Pelayanan Kami
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Seluruh guru dan tenaga kependidikan berkomitmen
                            memberikan layanan terbaik bagi peserta didik dan
                            orang tua.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {commitments.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.id}
                                    className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT PROGRAM */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Award size={17} />
                            Pengembangan Kompetensi
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Terus Belajar untuk Meningkatkan Kualitas Pendidikan
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Guru MTs NW Al Ikhlas Bagik Payung secara berkala mengikuti
                            kegiatan pengembangan kompetensi untuk meningkatkan
                            kualitas pembelajaran dan pelayanan pendidikan.
                        </p>

                        <div className="mt-9 space-y-4">
                            {[
                                "Pelatihan pembelajaran anak usia dini",
                                "Workshop kurikulum dan asesmen",
                                "Pengembangan media pembelajaran kreatif",
                                "Pelatihan pendidikan ramah anak",
                                "Pembinaan keagamaan dan karakter",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3"
                                >
                                    <CheckCircle2
                                        size={20}
                                        className="shrink-0 text-emerald-300"
                                    />

                                    <p className="font-semibold">{item}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="min-h-[500px]">
                        <img
                            src="/images/unit/mts/teachers/pelatihan-guru.jpg"
                            alt="Pelatihan guru MTs NW Al Ikhlas Bagik Payung"
                            className="h-full min-h-[500px] w-full object-cover"
                        />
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
                                Informasi Pendidikan
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Kenali Lebih Dekat MTs NW Al Ikhlas Bagik Payung
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Hubungi kami untuk mendapatkan informasi
                                mengenai guru, program pembelajaran, kegiatan,
                                dan penerimaan peserta didik baru.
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