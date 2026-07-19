// src/pages/units/mts/mtsProfile.tsx

import {
    ArrowRight,
    Award,
    BookOpen,
    Building2,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Heart,
    MapPin,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    Target,
    UserRound,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface IdentityItem {
    label: string;
    value: string;
}

interface MissionItem {
    id: number;
    text: string;
}

interface ValueItem {
    title: string;
    description: string;
    icon: typeof Heart;
}

interface StatisticItem {
    value: string;
    label: string;
    icon: typeof Users;
}

interface TimelineItem {
    year: string;
    title: string;
    description: string;
}

const schoolIdentity: IdentityItem[] = [
    {
        label: "Nama Madrasah",
        value: "MTs NW Al Ikhlas Bagik Payung",
    },
    {
        label: "Jenjang Pendidikan",
        value: "Madrasah Ibtidaiyah",
    },
    {
        label: "Status Madrasah",
        value: "Swasta",
    },
    {
        label: "Penyelenggara",
        value: "YPP Al Ikhlas NW Bagik Payung",
    },
    {
        label: "Akreditasi",
        value: "B",
    },
    {
        label: "Kurikulum",
        value: "Kurikulum Nasional dan Keagamaan",
    },
    {
        label: "Alamat",
        value: "Bagik Payung, Lombok Timur, Nusa Tenggara Barat",
    },
    {
        label: "Tahun Berdiri",
        value: "2002",
    },
];

const missions: MissionItem[] = [
    {
        id: 1,
        text: "Menyelenggarakan pembelajaran yang aktif, kreatif, efektif, dan menyenangkan.",
    },
    {
        id: 2,
        text: "Membentuk peserta didik yang beriman, bertakwa, dan berakhlakul karimah.",
    },
    {
        id: 3,
        text: "Mengembangkan kemampuan literasi, numerasi, sains, dan teknologi peserta didik.",
    },
    {
        id: 4,
        text: "Membimbing peserta didik dalam membaca, memahami, dan menghafal Al-Qur'an.",
    },
    {
        id: 5,
        text: "Mengembangkan bakat, minat, kreativitas, dan kemandirian peserta didik.",
    },
    {
        id: 6,
        text: "Menciptakan lingkungan madrasah yang aman, nyaman, bersih, dan ramah anak.",
    },
];

const schoolValues: ValueItem[] = [
    {
        title: "Religius",
        description:
            "Menanamkan nilai keimanan, ibadah, dan akhlak dalam kehidupan sehari-hari.",
        icon: BookOpen,
    },
    {
        title: "Berkarakter",
        description:
            "Membentuk peserta didik yang jujur, disiplin, bertanggung jawab, dan santun.",
        icon: ShieldCheck,
    },
    {
        title: "Berprestasi",
        description:
            "Mendorong peserta didik mengembangkan kemampuan akademik dan nonakademik.",
        icon: Award,
    },
    {
        title: "Kreatif",
        description:
            "Memberikan ruang bagi peserta didik untuk berpikir, berkarya, dan berinovasi.",
        icon: Sparkles,
    },
];

const statistics: StatisticItem[] = [
    {
        value: "240+",
        label: "Peserta Didik",
        icon: Users,
    },
    {
        value: "24",
        label: "Guru dan Staf",
        icon: UserRound,
    },
    {
        value: "12",
        label: "Ruang Belajar",
        icon: Building2,
    },
    {
        value: "35+",
        label: "Prestasi",
        icon: Star,
    },
];

const timelineItems: TimelineItem[] = [
    {
        year: "2002",
        title: "Awal Berdiri",
        description:
            "MTs NW Al Ikhlas Bagik Payung mulai menyelenggarakan pendidikan dasar berbasis keislaman.",
    },
    {
        year: "2008",
        title: "Pengembangan Gedung",
        description:
            "Pembangunan ruang kelas dan sarana pendukung untuk meningkatkan kualitas pembelajaran.",
    },
    {
        year: "2015",
        title: "Penguatan Program Keagamaan",
        description:
            "Pengembangan program tahfiz, pembiasaan ibadah, dan pendidikan karakter.",
    },
    {
        year: "2020",
        title: "Transformasi Pembelajaran",
        description:
            "Peningkatan penggunaan teknologi dan media pembelajaran yang lebih interaktif.",
    },
    {
        year: "2026",
        title: "Madrasah Unggul",
        description:
            "Terus berkembang sebagai madrasah yang Islami, berkualitas, dan berprestasi.",
    },
];

export default function mtsProfile() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-28 -top-28 h-96 w-96 rounded-full bg-emerald-400/15 blur-3xl" />
                <div className="absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-lime-300/10 blur-3xl" />

                <div className="absolute inset-0 opacity-[0.08]">
                    <div className="h-full w-full bg-[radial-gradient(circle_at_center,_white_1px,_transparent_1px)] bg-size-[28px_28px]" />
                </div>

                <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
                    <div>
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-bold backdrop-blur-sm">
                            <School size={17} />
                            Profil Madrasah
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight sm:text-5xl lg:text-6xl">
                            MTs NW Al Ikhlas
                            <span className="block text-emerald-300">
                                Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Madrasah Ibtidaiyah yang berkomitmen membentuk
                            generasi Islami, cerdas, mandiri, berprestasi, dan
                            berakhlakul karimah.
                        </p>

                        <div className="mt-8 flex flex-wrap gap-4 text-sm font-semibold text-emerald-50">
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
                        <div className="overflow-hidden rounded-[32px] border border-white/15 bg-white/10 p-3 shadow-2xl backdrop-blur-xl">
                            <img
                                src="/images/units/mts/profile/hero-profile.jpg"
                                alt="Profil MTs NW Al Ikhlas Bagik Payung"
                                className="h-[430px] w-full rounded-3xl object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/95 p-5 text-slate-900 shadow-xl backdrop-blur-md">
                            <div className="flex items-center gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-green-700 text-white">
                                    <GraduationCap size={24} />
                                </div>

                                <div>
                                    <p className="font-black">
                                        Madrasah Ibtidaiyah
                                    </p>

                                    <p className="mt-1 text-sm text-slate-500">
                                        YPP Al Ikhlas NW Bagik Payung
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* TENTANG */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-24 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
                <div className="relative">
                    <div className="overflow-hidden rounded-[32px] bg-slate-200 shadow-xl">
                        <img
                            src="/images/units/mts/profile/about.jpg"
                            alt="Kegiatan siswa MTs NW Al Ikhlas"
                            className="h-[500px] w-full object-cover"
                        />
                    </div>

                    <div className="absolute -bottom-6 -right-3 rounded-3xl bg-green-700 p-6 text-white shadow-xl sm:right-6">
                        <p className="text-4xl font-black">20+</p>
                        <p className="mt-1 text-sm font-bold text-green-100">
                            Tahun Mengabdi
                        </p>
                    </div>
                </div>

                <div className="pt-8 lg:pt-0">
                    <span className="text-sm font-black uppercase tracking-widest text-green-700">
                        Tentang Madrasah
                    </span>

                    <h2 className="mt-3 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                        Pendidikan Dasar Islami untuk Masa Depan Generasi
                    </h2>

                    <p className="mt-6 leading-8 text-slate-600">
                        MTs NW Al Ikhlas Bagik Payung merupakan salah satu unit
                        pendidikan yang berada di bawah naungan Yayasan Pondok
                        Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung.
                    </p>

                    <p className="mt-4 leading-8 text-slate-600">
                        Madrasah ini menyelenggarakan pendidikan dasar yang
                        mengintegrasikan ilmu pengetahuan umum, pendidikan
                        agama, pembentukan karakter, serta pengembangan bakat
                        dan minat peserta didik.
                    </p>

                    <div className="mt-7 grid gap-3 sm:grid-cols-2">
                        {[
                            "Pembelajaran aktif dan kreatif",
                            "Pembinaan akhlak dan karakter",
                            "Program tahfiz Al-Qur'an",
                            "Pengembangan bakat siswa",
                        ].map((item) => (
                            <div
                                key={item}
                                className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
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
                </div>
            </section>

            {/* IDENTITAS */}
            <section className="bg-white py-20">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="text-sm font-black uppercase tracking-widest text-green-700">
                            Identitas Madrasah
                        </span>

                        <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                            Informasi MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-4 leading-7 text-slate-600">
                            Informasi umum mengenai identitas dan penyelenggaraan
                            pendidikan di MTs NW Al Ikhlas Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-4 md:grid-cols-2">
                        {schoolIdentity.map((item) => (
                            <div
                                key={item.label}
                                className="flex flex-col gap-2 rounded-2xl border border-slate-200 bg-slate-50 p-5 sm:flex-row sm:items-center sm:justify-between"
                            >
                                <p className="text-sm font-bold text-slate-500">
                                    {item.label}
                                </p>

                                <p className="font-black text-slate-900 sm:text-right">
                                    {item.value}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* VISI MISI */}
            <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="grid gap-8 lg:grid-cols-2">
                    <article className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-green-900 to-emerald-700 p-8 text-white shadow-xl lg:p-10">
                        <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-2xl" />

                        <div className="relative">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15">
                                <Target size={28} />
                            </div>

                            <p className="mt-6 text-sm font-black uppercase tracking-widest text-emerald-200">
                                Visi Madrasah
                            </p>

                            <h2 className="mt-4 text-2xl font-black leading-10 sm:text-3xl">
                                “Terwujudnya peserta didik yang beriman,
                                bertakwa, berilmu, berprestasi, mandiri, dan
                                berakhlakul karimah.”
                            </h2>
                        </div>
                    </article>

                    <article className="rounded-[32px] border border-slate-200 bg-white p-8 shadow-sm lg:p-10">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                            <BookOpen size={28} />
                        </div>

                        <p className="mt-6 text-sm font-black uppercase tracking-widest text-green-700">
                            Misi Madrasah
                        </p>

                        <div className="mt-6 space-y-4">
                            {missions.map((mission) => (
                                <div
                                    key={mission.id}
                                    className="flex items-start gap-4"
                                >
                                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-green-700 text-xs font-black text-white">
                                        {mission.id}
                                    </span>

                                    <p className="text-sm leading-7 text-slate-600">
                                        {mission.text}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </article>
                </div>
            </section>

            {/* NILAI MADRASAH */}
            <section className="bg-slate-900 py-20 text-white">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="text-sm font-black uppercase tracking-widest text-emerald-300">
                            Nilai Utama
                        </span>

                        <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                            Nilai yang Menjadi Dasar Pendidikan
                        </h2>

                        <p className="mt-4 leading-7 text-slate-300">
                            Nilai-nilai utama yang diterapkan dalam proses
                            pembelajaran dan kehidupan sehari-hari di madrasah.
                        </p>
                    </div>

                    <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                        {schoolValues.map((value) => {
                            const Icon = value.icon;

                            return (
                                <article
                                    key={value.title}
                                    className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition hover:-translate-y-1 hover:bg-white/10"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-600 text-white">
                                        <Icon size={26} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black">
                                        {value.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-300">
                                        {value.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* KEPALA MADRASAH */}
            <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-8">
                <div className="relative">
                    <div className="overflow-hidden rounded-[32px] bg-slate-200 shadow-xl">
                        <img
                            src="/images/units/mts/profile/headmaster.jpg"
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
                        Bersama Membangun Generasi Islami dan Berprestasi
                    </h2>

                    <p className="mt-6 leading-8 text-slate-600">
                        Selamat datang di MTs NW Al Ikhlas Bagik Payung. Kami
                        berkomitmen menyelenggarakan pendidikan yang mampu
                        mengembangkan potensi peserta didik secara menyeluruh.
                    </p>

                    <p className="mt-4 leading-8 text-slate-600">
                        Dengan dukungan guru, orang tua, yayasan, dan
                        masyarakat, kami terus berusaha menciptakan lingkungan
                        belajar yang aman, nyaman, religius, dan menyenangkan.
                    </p>

                    <Link
                        to="/unit/mts/guru"
                        className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-green-700 px-6 py-3.5 text-sm font-black text-white transition hover:bg-green-800"
                    >
                        Lihat Guru dan Staf
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>

            {/* STATISTIK */}
            <section className="bg-white py-16">
                <div className="mx-auto grid max-w-7xl gap-5 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
                    {statistics.map((stat) => {
                        const Icon = stat.icon;

                        return (
                            <article
                                key={stat.label}
                                className="rounded-3xl border border-slate-200 bg-slate-50 p-6 text-center transition hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Icon size={27} />
                                </div>

                                <p className="mt-5 text-4xl font-black text-slate-900">
                                    {stat.value}
                                </p>

                                <p className="mt-2 text-sm font-bold text-slate-500">
                                    {stat.label}
                                </p>
                            </article>
                        );
                    })}
                </div>
            </section>

            {/* SEJARAH */}
            <section className="mx-auto max-w-5xl px-4 py-20 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-3xl text-center">
                    <span className="text-sm font-black uppercase tracking-widest text-green-700">
                        Perjalanan Madrasah
                    </span>

                    <h2 className="mt-3 text-3xl font-black text-slate-900 sm:text-4xl">
                        Sejarah Singkat MTs NW Al Ikhlas
                    </h2>

                    <p className="mt-4 leading-7 text-slate-600">
                        Perjalanan pengembangan MTs NW Al Ikhlas Bagik Payung dalam
                        memberikan layanan pendidikan kepada masyarakat.
                    </p>
                </div>

                <div className="relative mt-14">
                    <div className="absolute bottom-0 left-5 top-0 w-px bg-green-200 md:left-1/2" />

                    <div className="space-y-8">
                        {timelineItems.map((item, index) => (
                            <div
                                key={item.year}
                                className={`relative grid gap-6 md:grid-cols-2 ${index % 2 === 0
                                    ? ""
                                    : "md:[&>article]:col-start-2"
                                    }`}
                            >
                                <span className="absolute left-5 top-7 z-10 h-4 w-4 -translate-x-1/2 rounded-full border-4 border-white bg-green-700 shadow md:left-1/2" />

                                <article
                                    className={`
                                        ml-12
                                        rounded-3xl
                                        border
                                        border-slate-200
                                        bg-white
                                        p-6
                                        shadow-sm
                                        md:ml-0
                                        ${index % 2 === 0
                                            ? "md:mr-10"
                                            : "md:ml-10"
                                        }
                                    `}
                                >
                                    <div className="flex items-center gap-3">
                                        <CalendarDays
                                            size={19}
                                            className="text-green-700"
                                        />

                                        <span className="text-sm font-black text-green-700">
                                            {item.year}
                                        </span>
                                    </div>

                                    <h3 className="mt-4 text-xl font-black text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </article>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* LOKASI */}
            <section className="bg-white py-16">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col justify-between gap-8 rounded-[32px] bg-slate-900 p-8 text-white md:flex-row md:items-center lg:p-10">
                        <div className="flex items-start gap-4">
                            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-600">
                                <MapPin size={27} />
                            </div>

                            <div>
                                <p className="text-xl font-black">
                                    MTs NW Al Ikhlas Bagik Payung
                                </p>

                                <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
                                    Bagik Payung, Kecamatan Suralaga, Kabupaten
                                    Lombok Timur, Nusa Tenggara Barat.
                                </p>
                            </div>
                        </div>

                        <Link
                            to="/unit/mts/kontak"
                            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-slate-900 transition hover:bg-green-50"
                        >
                            Hubungi Madrasah
                            <ArrowRight size={18} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="px-4 py-16 sm:px-6 lg:px-8">
                <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 overflow-hidden rounded-[32px] bg-linear-to-r from-green-800 to-emerald-600 p-8 text-white shadow-xl md:flex-row md:items-center lg:p-12">
                    <div>
                        <p className="text-sm font-black uppercase tracking-widest text-emerald-200">
                            Penerimaan Peserta Didik Baru
                        </p>

                        <h2 className="mt-3 text-3xl font-black">
                            Bergabung Bersama MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-3 max-w-2xl leading-7 text-emerald-50">
                            Mari memberikan pendidikan dasar yang Islami,
                            berkualitas, dan menyenangkan untuk putra dan putri
                            Anda.
                        </p>
                    </div>

                    <Link
                        to="/unit/mts/ppdb"
                        className="inline-flex shrink-0 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 text-sm font-black text-green-800 transition hover:bg-green-50"
                    >
                        Informasi PPDB
                        <ArrowRight size={18} />
                    </Link>
                </div>
            </section>
        </main>
    );
}