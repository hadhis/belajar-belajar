// src/pages/unit/ra/RACurriculum.tsx

import {
    ArrowLeft,
    ArrowRight,
    Baby,
    BookOpen,
    Brain,
    CalendarDays,
    CheckCircle2,
    ClipboardCheck,
    Clock3,
    GraduationCap,
    HandHeart,
    Heart,
    Languages,
    Lightbulb,
    MessageCircle,
    Music2,
    Palette,
    PersonStanding,
    School,
    ShieldCheck,
    Sparkles,
    Star,
    Target,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface DevelopmentArea {
    id: number;
    title: string;
    description: string;
    points: string[];
    icon: typeof BookOpen;
}

interface LearningMethod {
    id: number;
    title: string;
    description: string;
    icon: typeof BookOpen;
}

interface DailySchedule {
    id: number;
    time: string;
    activity: string;
    description: string;
}

const curriculumStats = [
    {
        id: 1,
        value: "6",
        label: "Aspek Perkembangan",
        icon: Target,
    },
    {
        id: 2,
        value: "15+",
        label: "Program Pembelajaran",
        icon: BookOpen,
    },
    {
        id: 3,
        value: "5 Hari",
        label: "Kegiatan Belajar",
        icon: CalendarDays,
    },
    {
        id: 4,
        value: "100%",
        label: "Berpusat pada Anak",
        icon: Baby,
    },
];

const developmentAreas: DevelopmentArea[] = [
    {
        id: 1,
        title: "Nilai Agama dan Moral",
        description:
            "Membentuk kebiasaan beribadah, bersyukur, berdoa, dan berperilaku baik dalam kehidupan sehari-hari.",
        points: [
            "Hafalan doa harian",
            "Hafalan surah pendek",
            "Praktik wudu dan salat",
            "Pembiasaan akhlak mulia",
        ],
        icon: BookOpen,
    },
    {
        id: 2,
        title: "Fisik dan Motorik",
        description:
            "Mengembangkan koordinasi tubuh, kesehatan, kekuatan, keterampilan motorik halus, dan motorik kasar.",
        points: [
            "Senam dan gerak lagu",
            "Permainan luar ruangan",
            "Melipat dan menggunting",
            "Menulis dan menggambar",
        ],
        icon: PersonStanding,
    },
    {
        id: 3,
        title: "Kognitif",
        description:
            "Mengembangkan kemampuan berpikir, memecahkan masalah sederhana, mengamati, dan memahami lingkungan.",
        points: [
            "Mengenal angka dan bentuk",
            "Kegiatan eksperimen sederhana",
            "Permainan logika",
            "Pengamatan lingkungan",
        ],
        icon: Brain,
    },
    {
        id: 4,
        title: "Bahasa",
        description:
            "Mengembangkan kemampuan menyimak, berbicara, mengenal simbol, serta mengekspresikan gagasan.",
        points: [
            "Mendengarkan cerita",
            "Bercerita di depan kelas",
            "Mengenal huruf",
            "Percakapan sederhana",
        ],
        icon: Languages,
    },
    {
        id: 5,
        title: "Sosial dan Emosional",
        description:
            "Membantu anak mengenal emosi, membangun rasa percaya diri, mandiri, disiplin, dan mampu bekerja sama.",
        points: [
            "Belajar berbagi",
            "Bekerja dalam kelompok",
            "Mengelola emosi",
            "Melatih kemandirian",
        ],
        icon: Heart,
    },
    {
        id: 6,
        title: "Seni",
        description:
            "Mengembangkan kreativitas, imajinasi, ekspresi, dan apresiasi terhadap berbagai bentuk karya seni.",
        points: [
            "Menggambar dan mewarnai",
            "Bernyanyi dan menari",
            "Kerajinan tangan",
            "Permainan musik sederhana",
        ],
        icon: Palette,
    },
];

const learningMethods: LearningMethod[] = [
    {
        id: 1,
        title: "Belajar Sambil Bermain",
        description:
            "Anak memperoleh pengalaman belajar melalui permainan edukatif yang aman dan menyenangkan.",
        icon: Baby,
    },
    {
        id: 2,
        title: "Pembelajaran Tematik",
        description:
            "Materi pembelajaran disusun berdasarkan tema yang dekat dengan kehidupan dan lingkungan anak.",
        icon: BookOpen,
    },
    {
        id: 3,
        title: "Eksplorasi Lingkungan",
        description:
            "Anak diajak mengamati, mencoba, bertanya, dan mengenal lingkungan secara langsung.",
        icon: Lightbulb,
    },
    {
        id: 4,
        title: "Pembiasaan Positif",
        description:
            "Kebiasaan baik dilatih secara rutin melalui keteladanan dan kegiatan harian di sekolah.",
        icon: ShieldCheck,
    },
    {
        id: 5,
        title: "Bercerita dan Berdiskusi",
        description:
            "Guru mengembangkan kemampuan bahasa dan rasa percaya diri melalui cerita dan percakapan.",
        icon: MessageCircle,
    },
    {
        id: 6,
        title: "Seni dan Gerak",
        description:
            "Musik, gerakan, tarian, dan karya seni digunakan untuk membantu perkembangan anak.",
        icon: Music2,
    },
];

const featuredPrograms = [
    {
        id: 1,
        title: "Tahfiz Anak",
        description:
            "Program hafalan surah-surah pendek Al-Qur’an yang dilaksanakan secara bertahap dan menyenangkan.",
        icon: BookOpen,
    },
    {
        id: 2,
        title: "Praktik Ibadah",
        description:
            "Pembiasaan wudu, salat, doa, salam, dan adab islami dalam aktivitas sehari-hari.",
        icon: HandHeart,
    },
    {
        id: 3,
        title: "Literasi dan Numerasi",
        description:
            "Pengenalan awal huruf, kata, angka, pola, bentuk, dan konsep berhitung melalui permainan.",
        icon: Brain,
    },
    {
        id: 4,
        title: "Kreativitas dan Seni",
        description:
            "Kegiatan menggambar, mewarnai, bernyanyi, menari, serta membuat karya sederhana.",
        icon: Palette,
    },
];

const dailySchedule: DailySchedule[] = [
    {
        id: 1,
        time: "07.30 – 08.00",
        activity: "Penyambutan dan Kegiatan Awal",
        description:
            "Guru menyambut peserta didik, pemeriksaan kebersihan, salam, dan permainan awal.",
    },
    {
        id: 2,
        time: "08.00 – 08.30",
        activity: "Pembiasaan Keagamaan",
        description:
            "Doa pagi, hafalan surah pendek, hadis, doa harian, dan praktik ibadah.",
    },
    {
        id: 3,
        time: "08.30 – 09.30",
        activity: "Kegiatan Inti",
        description:
            "Pembelajaran tematik melalui bermain, eksplorasi, cerita, seni, dan kegiatan kelompok.",
    },
    {
        id: 4,
        time: "09.30 – 10.00",
        activity: "Istirahat dan Makan Bersama",
        description:
            "Mencuci tangan, berdoa, makan sehat, bermain, dan membiasakan kemandirian.",
    },
    {
        id: 5,
        time: "10.00 – 10.30",
        activity: "Kegiatan Penguatan",
        description:
            "Mengulang pengalaman belajar, menyanyi, bercerita, atau menyelesaikan karya.",
    },
    {
        id: 6,
        time: "10.30 – 11.00",
        activity: "Penutup",
        description:
            "Refleksi sederhana, pesan guru, doa penutup, dan persiapan pulang.",
    },
];

const assessmentMethods = [
    {
        id: 1,
        title: "Observasi Harian",
        description:
            "Guru mengamati perkembangan, perilaku, kemampuan, dan keterlibatan anak selama kegiatan.",
    },
    {
        id: 2,
        title: "Catatan Anekdot",
        description:
            "Guru mencatat kejadian penting yang menggambarkan perkembangan atau kebutuhan anak.",
    },
    {
        id: 3,
        title: "Hasil Karya",
        description:
            "Gambar, kerajinan, tulisan awal, dan karya lainnya digunakan sebagai dokumentasi perkembangan.",
    },
    {
        id: 4,
        title: "Portofolio Anak",
        description:
            "Kumpulan hasil kegiatan anak disusun untuk menunjukkan perkembangan dari waktu ke waktu.",
    },
    {
        id: 5,
        title: "Laporan Perkembangan",
        description:
            "Orang tua menerima informasi perkembangan anak secara berkala dalam bentuk laporan deskriptif.",
    },
    {
        id: 6,
        title: "Komunikasi Orang Tua",
        description:
            "Guru dan orang tua berdiskusi mengenai perkembangan, kebiasaan, dan kebutuhan peserta didik.",
    },
];

const parentRoles = [
    "Membiasakan doa dan ibadah di rumah",
    "Mendampingi kegiatan belajar sederhana",
    "Menjaga pola tidur dan pola makan anak",
    "Berkomunikasi secara aktif dengan guru",
    "Memberikan dukungan tanpa membandingkan anak",
    "Mendorong kemandirian dan rasa percaya diri",
];

export default function MTSCurriculum() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-28 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[640px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mts"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <BookOpen size={17} />
                            Kurikulum dan Pembelajaran
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Pembelajaran Aktif,
                            <span className="block text-emerald-200">
                                Islami, dan Menyenangkan
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Kurikulum MTs NW Al Ikhlas Bagik Payung dirancang untuk
                            mendukung perkembangan anak secara menyeluruh
                            melalui kegiatan belajar sambil bermain dan
                            pembiasaan nilai keislaman.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#kurikulum-mts"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Kurikulum
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                to="/unit/ra/profil"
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
                                Berpusat pada Anak
                            </div>

                            <div className="flex items-center gap-2">
                                <CheckCircle2
                                    size={18}
                                    className="text-emerald-300"
                                />
                                Belajar Sambil Bermain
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
                                src="/images/unit/mts/curriculum/hero-curriculum.jpg"
                                alt="Pembelajaran MTs NW Al Ikhlas Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Sparkles size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Pendekatan
                                    </p>

                                    <p className="font-black">
                                        Aktif dan Menyenangkan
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

                        <span className="font-semibold text-green-700">
                            Kurikulum
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {curriculumStats.map((item) => {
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

            {/* CURRICULUM INTRO */}
            <section
                id="kurikulum-mts"
                className="scroll-mt-24 px-6 pb-24 pt-8 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <GraduationCap size={17} />
                            Kurikulum MTs NW Al Ikhlas
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Kurikulum yang Menyesuaikan Tahap Perkembangan Anak
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Pembelajaran di MI NW 01 Bagik Payung disusun untuk
                            memberikan pengalaman yang bermakna, menyenangkan,
                            dan sesuai dengan kebutuhan perkembangan peserta
                            didik.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Guru tidak hanya mengenalkan pengetahuan awal,
                            tetapi juga membantu anak membentuk kebiasaan baik,
                            karakter, rasa percaya diri, kemampuan berkomunikasi,
                            serta keterampilan sosial.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Kegiatan pembelajaran mengintegrasikan nilai agama,
                            literasi, numerasi, seni, bahasa, motorik, serta
                            pembelajaran berbasis lingkungan.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Sesuai tahap perkembangan anak",
                                "Menghargai keunikan setiap anak",
                                "Menggunakan kegiatan tematik",
                                "Melibatkan orang tua",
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
                                src="/images/unit/mts/curriculum/pembelajaran-ra.jpg"
                                alt="Kegiatan pembelajaran peserta didik RA"
                                className="h-[530px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -left-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:left-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Star size={24} fill="currentColor" />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Anak adalah Pembelajar Aktif
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Anak belajar melalui pengalaman,
                                        interaksi, permainan, dan eksplorasi.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* DEVELOPMENT AREAS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Target size={17} />
                            Capaian Perkembangan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Enam Aspek Perkembangan Anak
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Setiap kegiatan dirancang untuk membantu anak
                            berkembang secara seimbang dan menyeluruh.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 md:grid-cols-2 xl:grid-cols-3">
                        {developmentAreas.map((area) => {
                            const Icon = area.icon;

                            return (
                                <article
                                    key={area.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition duration-300 hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {area.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {area.description}
                                    </p>

                                    <div className="mt-6 space-y-3 border-t border-slate-200 pt-5">
                                        {area.points.map((point) => (
                                            <div
                                                key={point}
                                                className="flex items-start gap-3"
                                            >
                                                <CheckCircle2
                                                    size={17}
                                                    className="mt-0.5 shrink-0 text-green-600"
                                                />

                                                <p className="text-sm font-semibold text-slate-700">
                                                    {point}
                                                </p>
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* LEARNING METHODS */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.7fr]">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <Lightbulb size={17} />
                                Metode Pembelajaran
                            </span>

                            <h2 className="mt-5 max-w-3xl text-3xl font-black text-slate-900 sm:text-4xl">
                                Pembelajaran yang Aktif, Kreatif, dan Ramah Anak
                            </h2>
                        </div>

                        <p className="leading-8 text-slate-600">
                            Guru menggunakan berbagai metode pembelajaran agar
                            anak terlibat aktif, merasa nyaman, dan memperoleh
                            pengalaman belajar yang bermakna.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {learningMethods.map((method) => {
                            const Icon = method.icon;

                            return (
                                <article
                                    key={method.id}
                                    className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {method.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {method.description}
                                    </p>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* FEATURED PROGRAMS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Sparkles size={17} />
                            Program Pembelajaran
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Program Unggulan dalam Kurikulum MTs NW Al Ikhlas
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Program pembelajaran yang membantu membentuk
                            kemampuan dasar, karakter, dan kebiasaan islami
                            peserta didik.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {featuredPrograms.map((program) => {
                            const Icon = program.icon;

                            return (
                                <article
                                    key={program.id}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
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
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* DAILY SCHEDULE */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.75fr_1.25fr]">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Clock3 size={17} />
                            Kegiatan Harian
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Alur Kegiatan Belajar Peserta Didik
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Kegiatan harian disusun secara teratur namun tetap
                            fleksibel, menyesuaikan kebutuhan, kondisi, dan
                            perkembangan peserta didik.
                        </p>

                        <div className="mt-8 overflow-hidden rounded-[2rem]">
                            <img
                                src="/images/unit/mts/curriculum/kegiatan-harian.jpg"
                                alt="Kegiatan harian peserta didik RA"
                                className="h-[360px] w-full object-cover"
                            />
                        </div>
                    </div>

                    <div className="space-y-4">
                        {dailySchedule.map((item, index) => (
                            <article
                                key={item.id}
                                className="group grid gap-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-green-200 hover:shadow-lg sm:grid-cols-[145px_1fr]"
                            >
                                <div className="flex items-start gap-3 sm:block">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 font-black text-green-700 sm:mb-3">
                                        {index + 1}
                                    </div>

                                    <p className="font-black text-green-700">
                                        {item.time}
                                    </p>
                                </div>

                                <div>
                                    <h3 className="text-lg font-black text-slate-900">
                                        {item.activity}
                                    </h3>

                                    <p className="mt-2 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ASSESSMENT */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <ClipboardCheck size={17} />
                            Asesmen Perkembangan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Memantau Perkembangan Anak Secara Berkelanjutan
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Penilaian tidak berfokus pada angka, tetapi pada
                            proses, kemajuan, kemampuan, dan kebutuhan
                            perkembangan setiap anak.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {assessmentMethods.map((item, index) => (
                            <article
                                key={item.id}
                                className="rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:border-green-200 hover:bg-green-50"
                            >
                                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-700 text-lg font-black text-white">
                                    {index + 1}
                                </div>

                                <h3 className="mt-5 text-xl font-black text-slate-900">
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-sm leading-7 text-slate-600">
                                    {item.description}
                                </p>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* PARENT COLLABORATION */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Users size={17} />
                            Kolaborasi dengan Orang Tua
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Pendidikan Anak Dilaksanakan Bersama Sekolah dan
                            Keluarga
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Keberhasilan perkembangan anak membutuhkan kerja
                            sama yang baik antara guru dan orang tua.
                        </p>

                        <div className="mt-9 grid gap-4">
                            {parentRoles.map((item) => (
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
                            src="/images/unit/mts/curriculum/kolaborasi-orang-tua.jpg"
                            alt="Kolaborasi guru dan orang tua"
                            className="h-full min-h-[520px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* CURRICULUM PRINCIPLES */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <ShieldCheck size={17} />
                            Prinsip Pembelajaran
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Prinsip yang Menjadi Dasar Kurikulum Kami
                        </h2>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {[
                            {
                                title: "Berpusat pada Anak",
                                description:
                                    "Kegiatan disesuaikan dengan kebutuhan, minat, kemampuan, dan tahap perkembangan anak.",
                                icon: Baby,
                            },
                            {
                                title: "Menyenangkan",
                                description:
                                    "Pembelajaran berlangsung melalui permainan, cerita, seni, gerak, dan pengalaman langsung.",
                                icon: Sparkles,
                            },
                            {
                                title: "Inklusif",
                                description:
                                    "Setiap anak dihargai dan mendapatkan kesempatan belajar sesuai karakteristiknya.",
                                icon: Users,
                            },
                            {
                                title: "Islami",
                                description:
                                    "Nilai agama, akhlak, ibadah, dan keteladanan diterapkan dalam kegiatan sehari-hari.",
                                icon: BookOpen,
                            },
                        ].map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.title}
                                    className="group rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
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

            {/* CTA */}
            <section className="px-6 py-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-green-800 via-emerald-700 to-green-600 px-7 py-14 text-white shadow-2xl sm:px-12 lg:px-16">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="font-bold text-emerald-200">
                                Pendidikan Awal yang Bermakna
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Tumbuh dan Belajar Bersama MTs NW Al Ikhlas Bagik Payung
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Bergabunglah bersama lingkungan pendidikan yang
                                islami, ramah anak, kreatif, dan menyenangkan.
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