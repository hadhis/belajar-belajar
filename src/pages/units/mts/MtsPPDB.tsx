// src/pages/unit/ra/RAPPDB.tsx

import { useState, type FormEvent } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Baby,
    BookOpenCheck,
    CalendarDays,
    Check,
    CheckCircle2,
    ChevronDown,
    ClipboardCheck,
    Clock3,
    FileText,
    GraduationCap,
    HeartHandshake,
    HelpCircle,
    Info,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
    School,
    Send,
    ShieldCheck,
    Sparkles,
    Upload,
    UserRound,
    Users,
    WalletCards,
} from "lucide-react";
import { Link } from "react-router-dom";

interface RegistrationStep {
    id: number;
    title: string;
    description: string;
    icon: typeof FileText;
}

interface Requirement {
    id: number;
    title: string;
    description: string;
}

interface ScheduleItem {
    id: number;
    stage: string;
    date: string;
    description: string;
    status: "Dibuka" | "Akan Datang" | "Selesai";
}

interface FAQItem {
    id: number;
    question: string;
    answer: string;
}

interface FormData {
    parentName: string;
    childName: string;
    birthDate: string;
    gender: string;
    phone: string;
    email: string;
    address: string;
    message: string;
}

const registrationStats = [
    {
        id: 1,
        value: "2",
        label: "Kelompok Belajar",
        icon: Users,
    },
    {
        id: 2,
        value: "4–6",
        label: "Rentang Usia",
        icon: Baby,
    },
    {
        id: 3,
        value: "5 Hari",
        label: "Kegiatan Belajar",
        icon: CalendarDays,
    },
    {
        id: 4,
        value: "Terbuka",
        label: "Pendaftaran",
        icon: ClipboardCheck,
    },
];

const registrationSteps: RegistrationStep[] = [
    {
        id: 1,
        title: "Mengisi Formulir",
        description:
            "Orang tua atau wali mengisi formulir pendaftaran peserta didik baru secara lengkap.",
        icon: FileText,
    },
    {
        id: 2,
        title: "Menyerahkan Berkas",
        description:
            "Dokumen persyaratan diserahkan kepada panitia PPDB untuk diperiksa dan diverifikasi.",
        icon: Upload,
    },
    {
        id: 3,
        title: "Verifikasi Data",
        description:
            "Panitia memeriksa kesesuaian data calon peserta didik dan dokumen pendukung.",
        icon: ClipboardCheck,
    },
    {
        id: 4,
        title: "Observasi Anak",
        description:
            "Calon peserta didik mengikuti kegiatan pengenalan sederhana bersama guru RA.",
        icon: UserRound,
    },
    {
        id: 5,
        title: "Pengumuman",
        description:
            "Hasil penerimaan disampaikan kepada orang tua atau wali melalui kontak yang didaftarkan.",
        icon: MessageCircle,
    },
    {
        id: 6,
        title: "Daftar Ulang",
        description:
            "Peserta didik yang diterima melakukan daftar ulang dan melengkapi administrasi.",
        icon: CheckCircle2,
    },
];

const requirements: Requirement[] = [
    {
        id: 1,
        title: "Fotokopi Akta Kelahiran",
        description: "Menyerahkan 2 lembar fotokopi akta kelahiran anak.",
    },
    {
        id: 2,
        title: "Fotokopi Kartu Keluarga",
        description: "Menyerahkan 2 lembar fotokopi Kartu Keluarga.",
    },
    {
        id: 3,
        title: "Fotokopi KTP Orang Tua",
        description:
            "Fotokopi KTP ayah, ibu, atau wali masing-masing 1 lembar.",
    },
    {
        id: 4,
        title: "Pas Foto Anak",
        description:
            "Pas foto berwarna ukuran 3 × 4 sebanyak 3 lembar.",
    },
    {
        id: 5,
        title: "Kartu Identitas Anak",
        description:
            "Fotokopi KIA jika sudah tersedia.",
    },
    {
        id: 6,
        title: "Formulir Pendaftaran",
        description:
            "Formulir diisi dengan lengkap dan ditandatangani orang tua atau wali.",
    },
];

const scheduleItems: ScheduleItem[] = [
    {
        id: 1,
        stage: "Pendaftaran Gelombang I",
        date: "Januari – Maret",
        description:
            "Pendaftaran awal dengan kuota terbatas untuk calon peserta didik baru.",
        status: "Dibuka",
    },
    {
        id: 2,
        stage: "Pendaftaran Gelombang II",
        date: "April – Juni",
        description:
            "Pendaftaran lanjutan selama kuota peserta didik masih tersedia.",
        status: "Akan Datang",
    },
    {
        id: 3,
        stage: "Observasi dan Verifikasi",
        date: "Sesuai Jadwal",
        description:
            "Pelaksanaan observasi anak dan pemeriksaan kelengkapan dokumen.",
        status: "Akan Datang",
    },
    {
        id: 4,
        stage: "Daftar Ulang",
        date: "Setelah Pengumuman",
        description:
            "Penyelesaian administrasi bagi calon peserta didik yang diterima.",
        status: "Akan Datang",
    },
];

const benefits = [
    {
        id: 1,
        title: "Lingkungan Islami",
        description:
            "Pembiasaan doa, ibadah, adab, dan akhlak mulia diterapkan dalam kegiatan harian.",
        icon: BookOpenCheck,
    },
    {
        id: 2,
        title: "Pembelajaran Ramah Anak",
        description:
            "Kegiatan dirancang aman, aktif, kreatif, dan sesuai perkembangan anak.",
        icon: ShieldCheck,
    },
    {
        id: 3,
        title: "Guru Berpengalaman",
        description:
            "Peserta didik didampingi guru yang memahami pendidikan anak usia dini.",
        icon: GraduationCap,
    },
    {
        id: 4,
        title: "Komunikasi dengan Orang Tua",
        description:
            "Sekolah membangun kerja sama aktif dengan orang tua dalam mendampingi anak.",
        icon: HeartHandshake,
    },
];

const faqItems: FAQItem[] = [
    {
        id: 1,
        question: "Berapa usia minimal untuk mendaftar di MTs NW Al Ikhlas?",
        answer:
            "Penerimaan peserta didik umumnya disesuaikan dengan kelompok usia 4 sampai 6 tahun. Ketentuan akhir dapat disesuaikan dengan tahun ajaran dan kebijakan sekolah.",
    },
    {
        id: 2,
        question: "Apakah calon peserta didik harus mengikuti tes?",
        answer:
            "Tidak ada tes akademik. Calon peserta didik dapat mengikuti observasi sederhana untuk mengenal kesiapan, kebiasaan, dan kebutuhan pendampingannya.",
    },
    {
        id: 3,
        question: "Apakah pendaftaran dapat dilakukan secara online?",
        answer:
            "Formulir minat dapat dikirim melalui halaman ini. Untuk pendaftaran resmi, orang tua tetap perlu melakukan konfirmasi dan menyerahkan dokumen kepada panitia.",
    },
    {
        id: 4,
        question: "Bagaimana cara mengetahui biaya pendidikan?",
        answer:
            "Informasi biaya pendaftaran, seragam, dan pendidikan dapat diperoleh langsung dari panitia PPDB karena nominal dapat berubah sesuai tahun ajaran.",
    },
    {
        id: 5,
        question: "Apakah kuota peserta didik terbatas?",
        answer:
            "Ya. Kuota disesuaikan dengan jumlah ruang belajar, kelompok kelas, dan rasio pendampingan guru terhadap peserta didik.",
    },
];

const initialFormData: FormData = {
    parentName: "",
    childName: "",
    birthDate: "",
    gender: "",
    phone: "",
    email: "",
    address: "",
    message: "",
};

export default function MtsPPDB() {
    const [openFAQ, setOpenFAQ] = useState<number | null>(1);
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        setIsSubmitted(true);
        setFormData(initialFormData);
    };

    const updateField = (
        field: keyof FormData,
        value: string,
    ) => {
        setFormData((current) => ({
            ...current,
            [field]: value,
        }));

        if (isSubmitted) {
            setIsSubmitted(false);
        }
    };

    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-14 px-6 pb-24 pt-32 lg:grid-cols-[1.05fr_0.95fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mts"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Sparkles size={17} />
                            Penerimaan Peserta Didik Baru
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            PPDB MTs NW Al Ikhlas
                            <span className="block text-emerald-200">
                                Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Bergabunglah bersama lingkungan pendidikan adrasah Ibtidaiyah yang islami, ramah anak, aktif, kreatif,
                            dan menyenangkan.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#formulir-minat"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Isi Formulir Minat
                                <ArrowRight size={18} />
                            </a>

                            <a
                                href="#persyaratan"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Lihat Persyaratan
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Proses mudah",
                                "Informasi transparan",
                                "Pendampingan panitia",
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
                                src="/images/unit/mts/ppdb/hero-ppdb.jpg"
                                alt="PPDB MTs NW Al Ikhlas Bagik Payung"
                                className="h-[410px] w-full rounded-[2rem] object-cover sm:h-[490px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <ClipboardCheck size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Tahun Ajaran Baru
                                    </p>

                                    <p className="font-black">
                                        Pendaftaran Dibuka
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
                            to="/unit/mts"
                            className="transition hover:text-green-700"
                        >
                            MTs NW Al Ikhlas
                        </Link>

                        <span>/</span>
                        {/* <p>08xx-xxxx-xxxx</p>
                        <p>ppdb@ranwbagikpayung.sch.id</p> */}

                        <span className="font-semibold text-green-700">
                            PPDB
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {registrationStats.map((item) => {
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

            {/* INTRODUCTION */}
            <section className="px-6 pb-24 pt-8 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/ra/ppdb/peserta-didik.jpg"
                                alt="Peserta didik MTs NW Al Ikhlas Bagik Payung"
                                className="h-[520px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -right-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:right-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Baby size={24} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Tumbuh dengan Bahagia
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Anak belajar, bermain, dan berkembang
                                        dalam lingkungan yang penuh perhatian.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <School size={17} />
                            Selamat Datang
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Awal Pendidikan yang Bermakna untuk Putra-Putri Anda
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            MTs NW Al Ikhlas Bagik Payung membuka kesempatan bagi calon
                            peserta didik untuk bergabung dalam lingkungan
                            pendidikan yang mengutamakan nilai agama, karakter,
                            kreativitas, dan perkembangan anak.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Proses penerimaan dirancang sederhana dan
                            komunikatif agar orang tua memperoleh informasi yang
                            jelas mengenai program, kegiatan, persyaratan, dan
                            administrasi sekolah.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Pembelajaran islami",
                                "Guru ramah dan berpengalaman",
                                "Lingkungan aman",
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
                    </div>
                </div>
            </section>

            {/* REGISTRATION STEPS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <ClipboardCheck size={17} />
                            Alur Pendaftaran
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Langkah Pendaftaran Peserta Didik Baru
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Ikuti tahapan berikut untuk menyelesaikan proses
                            pendaftaran di MTs NW Al Ikhlas Bagik Payung.
                        </p>
                    </div>

                    <div className="relative mt-16">
                        <div className="absolute left-7 top-0 hidden h-full w-px bg-green-200 md:left-1/2 md:block" />

                        <div className="space-y-7">
                            {registrationSteps.map((step, index) => {
                                const Icon = step.icon;
                                const isLeft = index % 2 === 0;

                                return (
                                    <article
                                        key={step.id}
                                        className={`relative grid items-center gap-8 md:grid-cols-2 ${isLeft ? "" : "md:text-left"
                                            }`}
                                    >
                                        <div
                                            className={
                                                isLeft
                                                    ? "md:pr-14"
                                                    : "md:order-2 md:pl-14"
                                            }
                                        >
                                            <div className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:border-green-200 hover:bg-white hover:shadow-xl">
                                                <div className="flex items-start gap-4">
                                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                                        <Icon size={27} />
                                                    </div>

                                                    <div>
                                                        <p className="text-sm font-black text-green-700">
                                                            Tahap {step.id}
                                                        </p>

                                                        <h3 className="mt-1 text-xl font-black text-slate-900">
                                                            {step.title}
                                                        </h3>

                                                        <p className="mt-3 text-sm leading-7 text-slate-600">
                                                            {step.description}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                        <div
                                            className={
                                                isLeft
                                                    ? "hidden md:block"
                                                    : "hidden md:order-1 md:block"
                                            }
                                        />

                                        <div className="absolute left-1/2 top-1/2 hidden h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-4 border-white bg-green-700 font-black text-white shadow-lg md:flex">
                                            {step.id}
                                        </div>
                                    </article>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            {/* REQUIREMENTS */}
            <section
                id="persyaratan"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.75fr]">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <FileText size={17} />
                                Dokumen Pendaftaran
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Persyaratan Calon Peserta Didik Baru
                            </h2>
                        </div>

                        <p className="leading-8 text-slate-600">
                            Siapkan dokumen berikut agar proses pemeriksaan dan
                            verifikasi pendaftaran dapat berlangsung dengan
                            lancar.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {requirements.map((requirement, index) => (
                            <article
                                key={requirement.id}
                                className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="flex h-13 w-13 items-center justify-center rounded-2xl bg-green-700 text-lg font-black text-white">
                                    {index + 1}
                                </div>

                                <h3 className="mt-6 text-xl font-black text-slate-900">
                                    {requirement.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {requirement.description}
                                </p>
                            </article>
                        ))}
                    </div>

                    <div className="mt-8 flex items-start gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-6">
                        <Info
                            size={24}
                            className="mt-0.5 shrink-0 text-amber-600"
                        />

                        <div>
                            <p className="font-black text-amber-900">
                                Informasi Penting
                            </p>

                            <p className="mt-2 text-sm leading-7 text-amber-800">
                                Dokumen asli dapat diminta untuk ditunjukkan
                                kepada panitia pada saat verifikasi. Persyaratan
                                dapat disesuaikan dengan ketentuan tahun ajaran
                                berjalan.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* SCHEDULE */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <CalendarDays size={17} />
                            Jadwal PPDB
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Tahapan dan Waktu Pendaftaran
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Jadwal berikut merupakan contoh dan perlu
                            disesuaikan dengan jadwal resmi MTs NW Al Ikhlas Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-sm">
                        <div className="hidden grid-cols-[1.1fr_0.7fr_1.4fr_0.5fr] gap-5 bg-green-800 px-7 py-5 text-sm font-bold text-white lg:grid">
                            <p>Tahapan</p>
                            <p>Waktu</p>
                            <p>Keterangan</p>
                            <p>Status</p>
                        </div>

                        <div className="divide-y divide-slate-200">
                            {scheduleItems.map((item) => (
                                <article
                                    key={item.id}
                                    className="grid gap-5 px-6 py-6 transition hover:bg-green-50 lg:grid-cols-[1.1fr_0.7fr_1.4fr_0.5fr] lg:items-center lg:px-7"
                                >
                                    <div>
                                        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                                            Tahapan
                                        </p>

                                        <h3 className="font-black text-slate-900">
                                            {item.stage}
                                        </h3>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                                            Waktu
                                        </p>

                                        <p className="flex items-center gap-2 font-semibold text-slate-700">
                                            <Clock3
                                                size={18}
                                                className="text-green-700"
                                            />
                                            {item.date}
                                        </p>
                                    </div>

                                    <div>
                                        <p className="mb-1 text-xs font-bold uppercase tracking-wide text-slate-400 lg:hidden">
                                            Keterangan
                                        </p>

                                        <p className="text-sm leading-7 text-slate-600">
                                            {item.description}
                                        </p>
                                    </div>

                                    <div>
                                        <span
                                            className={`inline-flex w-fit rounded-full px-3 py-1.5 text-xs font-bold ${item.status === "Dibuka"
                                                ? "bg-green-100 text-green-700"
                                                : item.status ===
                                                    "Selesai"
                                                    ? "bg-slate-200 text-slate-600"
                                                    : "bg-amber-100 text-amber-700"
                                                }`}
                                        >
                                            {item.status}
                                        </span>
                                    </div>
                                </article>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* COST INFORMATION */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-[1.05fr_0.95fr]">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <WalletCards size={17} />
                            Informasi Administrasi
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Biaya Pendidikan Disampaikan Secara Terbuka
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Rincian biaya pendaftaran dan pendidikan disampaikan
                            langsung oleh panitia agar orang tua memperoleh
                            informasi yang jelas dan terbaru.
                        </p>

                        <div className="mt-9 space-y-4">
                            {[
                                "Biaya formulir pendaftaran",
                                "Biaya daftar ulang",
                                "Seragam peserta didik",
                                "Buku dan perlengkapan belajar",
                                "Iuran pendidikan bulanan",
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

                        <div className="mt-8 rounded-2xl border border-amber-300/20 bg-amber-300/10 p-5">
                            <p className="text-sm leading-7 text-amber-100">
                                Nominal biaya harus diganti sesuai keputusan
                                resmi MTs NW Al Ikhlas Bagik Payung pada tahun ajaran
                                berjalan.
                            </p>
                        </div>
                    </div>

                    <div className="min-h-[520px]">
                        <img
                            src="/images/unit/mts/ppdb/informasi-orang-tua.jpg"
                            alt="Pelayanan informasi PPDB kepada orang tua"
                            className="h-full min-h-[520px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* BENEFITS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Sparkles size={17} />
                            Mengapa Memilih Kami
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Pendidikan Awal untuk Membentuk Dasar Masa Depan
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {benefits.map((benefit) => {
                            const Icon = benefit.icon;

                            return (
                                <article
                                    key={benefit.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {benefit.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {benefit.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* INTEREST FORM */}
            <section
                id="formulir-minat"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-xl lg:grid-cols-[0.75fr_1.25fr]">
                    <div className="bg-linear-to-br from-green-950 via-emerald-900 to-green-700 p-8 text-white sm:p-12">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Send size={17} />
                            Formulir Minat
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight">
                            Sampaikan Minat Pendaftaran Anda
                        </h2>

                        <p className="mt-5 leading-8 text-emerald-100">
                            Isi data singkat berikut. Panitia PPDB dapat
                            menghubungi orang tua atau wali untuk memberikan
                            informasi lebih lanjut.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <Phone size={21} />
                                </div>

                                <div>
                                    <p className="font-black">Telepon</p>
                                    <p className="mt-1 text-sm text-emerald-100">
                                        08191-823-7197
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <Mail size={21} />
                                </div>

                                <div>
                                    <p className="font-black">Email</p>
                                    <p className="mt-1 text-sm text-emerald-100">
                                        ppdb@mtsnwbagikpayung.sch.id
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="font-black">Alamat</p>
                                    <p className="mt-1 text-sm leading-6 text-emerald-100">
                                        Bagik Payung, Kecamatan Suralaga,
                                        Kabupaten Lombok Timur
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <form
                        onSubmit={handleSubmit}
                        className="p-8 sm:p-12"
                    >
                        <div>
                            <p className="text-sm font-bold text-green-700">
                                Data Calon Peserta Didik
                            </p>

                            <h3 className="mt-2 text-2xl font-black text-slate-900">
                                Isi Data dengan Lengkap
                            </h3>
                        </div>

                        {isSubmitted && (
                            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4">
                                <CheckCircle2
                                    size={22}
                                    className="mt-0.5 shrink-0 text-green-700"
                                />

                                <div>
                                    <p className="font-black text-green-800">
                                        Data berhasil dicatat
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-green-700">
                                        Ini masih simulasi tampilan. Hubungkan
                                        formulir ke API atau backend agar data
                                        benar-benar tersimpan.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="parentName"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nama Orang Tua atau Wali
                                </label>

                                <input
                                    id="parentName"
                                    type="text"
                                    required
                                    value={formData.parentName}
                                    onChange={(event) =>
                                        updateField(
                                            "parentName",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Masukkan nama orang tua"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="childName"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nama Calon Peserta Didik
                                </label>

                                <input
                                    id="childName"
                                    type="text"
                                    required
                                    value={formData.childName}
                                    onChange={(event) =>
                                        updateField(
                                            "childName",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Masukkan nama lengkap anak"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="birthDate"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Tanggal Lahir
                                </label>

                                <input
                                    id="birthDate"
                                    type="date"
                                    required
                                    value={formData.birthDate}
                                    onChange={(event) =>
                                        updateField(
                                            "birthDate",
                                            event.target.value,
                                        )
                                    }
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="gender"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Jenis Kelamin
                                </label>

                                <select
                                    id="gender"
                                    required
                                    value={formData.gender}
                                    onChange={(event) =>
                                        updateField(
                                            "gender",
                                            event.target.value,
                                        )
                                    }
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                >
                                    <option value="">
                                        Pilih jenis kelamin
                                    </option>
                                    <option value="Laki-laki">
                                        Laki-laki
                                    </option>
                                    <option value="Perempuan">
                                        Perempuan
                                    </option>
                                </select>
                            </div>

                            <div>
                                <label
                                    htmlFor="phone"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nomor WhatsApp
                                </label>

                                <input
                                    id="phone"
                                    type="tel"
                                    required
                                    value={formData.phone}
                                    onChange={(event) =>
                                        updateField(
                                            "phone",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="08xxxxxxxxxx"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Email
                                </label>

                                <input
                                    id="email"
                                    type="email"
                                    value={formData.email}
                                    onChange={(event) =>
                                        updateField(
                                            "email",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="nama@email.com"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="address"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Alamat
                                </label>

                                <textarea
                                    id="address"
                                    required
                                    rows={3}
                                    value={formData.address}
                                    onChange={(event) =>
                                        updateField(
                                            "address",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Masukkan alamat lengkap"
                                    className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="message"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Pesan atau Pertanyaan
                                </label>

                                <textarea
                                    id="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={(event) =>
                                        updateField(
                                            "message",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Tuliskan informasi yang ingin ditanyakan"
                                    className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-4 font-black text-white shadow-lg transition hover:bg-green-800 sm:w-auto"
                        >
                            <Send size={19} />
                            Kirim Formulir Minat
                        </button>
                    </form>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr]">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <HelpCircle size={17} />
                            Pertanyaan Umum
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Informasi yang Sering Ditanyakan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Temukan jawaban singkat mengenai usia pendaftaran,
                            proses observasi, biaya, kuota, dan pendaftaran
                            peserta didik.
                        </p>

                        <div className="mt-8 rounded-3xl bg-green-50 p-6">
                            <MessageCircle
                                size={28}
                                className="text-green-700"
                            />

                            <h3 className="mt-4 text-xl font-black text-slate-900">
                                Masih memiliki pertanyaan?
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Hubungi panitia PPDB untuk mendapatkan informasi
                                yang sesuai dengan tahun ajaran berjalan.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {faqItems.map((item) => {
                            const isOpen = openFAQ === item.id;

                            return (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFAQ(
                                                isOpen ? null : item.id,
                                            )
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 p-6 text-left"
                                    >
                                        <span className="font-black text-slate-900">
                                            {item.question}
                                        </span>

                                        <span
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 transition ${isOpen ? "rotate-180" : ""
                                                }`}
                                        >
                                            <ChevronDown size={20} />
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-slate-200 px-6 py-5">
                                            <p className="leading-8 text-slate-600">
                                                {item.answer}
                                            </p>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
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
                                PPDB MTs NW Al Ikhlas Bagik Payung
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Mari Bergabung Bersama Keluarga Besar MTs NW Al Ikhlas
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Dapatkan informasi terbaru mengenai jadwal,
                                persyaratan, kuota, dan administrasi pendaftaran
                                langsung dari panitia PPDB.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <a
                                href="#formulir-minat"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-green-800 shadow-xl transition hover:bg-emerald-50"
                            >
                                Isi Formulir
                                <ArrowRight size={19} />
                            </a>

                            <Link
                                to="/kontak"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                Hubungi Panitia
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}