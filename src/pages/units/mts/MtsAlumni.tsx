// src/pages/unit/ra/RAAlumni.tsx

import {
    useMemo,
    useState,
    type FormEvent,
} from "react";
import {
    ArrowLeft,
    ArrowRight,
    Award,
    Baby,
    BookOpen,
    CalendarDays,
    CheckCircle2,
    GraduationCap,
    Heart,
    HeartHandshake,
    Mail,
    MapPin,
    MessageCircle,
    School,
    Send,
    Sparkles,
    Star,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

type GraduationYear =
    | "Semua"
    | "2026"
    | "2025"
    | "2024"
    | "2023";

interface Alumni {
    id: number;
    name: string;
    graduationYear: Exclude<GraduationYear, "Semua">;
    currentSchool: string;
    achievement: string;
    quote: string;
    image: string;
}

interface ParentTestimonial {
    id: number;
    parentName: string;
    childName: string;
    graduationYear: string;
    testimonial: string;
    image: string;
}

interface AlumniFormData {
    alumniName: string;
    graduationYear: string;
    currentSchool: string;
    parentName: string;
    phone: string;
    message: string;
}

const alumniYears: GraduationYear[] = [
    "Semua",
    "2026",
    "2025",
    "2024",
    "2023",
];

const alumniStats = [
    {
        id: 1,
        value: "500+",
        label: "Alumni",
        icon: GraduationCap,
    },
    {
        id: 2,
        value: "20+",
        label: "Angkatan",
        icon: CalendarDays,
    },
    {
        id: 3,
        value: "15+",
        label: "Sekolah Lanjutan",
        icon: School,
    },
    {
        id: 4,
        value: "100%",
        label: "Terhubung dalam Keluarga",
        icon: HeartHandshake,
    },
];

const alumniList: Alumni[] = [
    {
        id: 1,
        name: "Ahmad Fadli",
        graduationYear: "2026",
        currentSchool: "MTs NW Al Ikhlas Bagik Payung",
        achievement: "Siswa Aktif dan Berprestasi",
        quote:
            "Saya senang pernah belajar di MTs NW Al Ikhlas karena gurunya baik dan banyak kegiatan menyenangkan.",
        image: "/images/unit/mts/alumni/alumni-01.jpg",
    },
    {
        id: 2,
        name: "Siti Aisyah",
        graduationYear: "2026",
        currentSchool: "MTs NW Al Ikhlas Bagik Payung",
        achievement: "Juara Kelas",
        quote:
            "Di MTs NW Al Ikhlas saya belajar berdoa, membaca, menggambar, dan tampil percaya diri.",
        image: "/images/unit/mts/alumni/alumni-02.jpg",
    },
    {
        id: 3,
        name: "Muhammad Rizki",
        graduationYear: "2025",
        currentSchool: "SD Negeri Bagik Payung",
        achievement: "Juara Lomba Mewarnai",
        quote:
            "Kegiatan seni di MTs NW Al Ikhlas membuat saya senang menggambar dan membuat karya.",
        image: "/images/unit/mts/alumni/alumni-03.jpg",
    },
    {
        id: 4,
        name: "Nurul Hikmah",
        graduationYear: "2025",
        currentSchool: "MTs NW Al Ikhlas Bagik Payung",
        achievement: "Hafalan Surah Pendek",
        quote:
            "Saya masih mengingat doa dan surah pendek yang diajarkan guru MTs NW Al Ikhlas.",
        image: "/images/unit/mts/alumni/alumni-04.jpg",
    },
    {
        id: 5,
        name: "Fahri Ramadhan",
        graduationYear: "2024",
        currentSchool: "MTs NW Al Ikhlas Bagik Payung",
        achievement: "Siswa Disiplin",
        quote:
            "mts mengajarkan saya datang tepat waktu, mandiri, dan bertanggung jawab.",
        image: "/images/unit/mts/alumni/alumni-05.jpg",
    },
    {
        id: 6,
        name: "Zahra Maulida",
        graduationYear: "2024",
        currentSchool: "SD Islam Bagik Payung",
        achievement: "Juara Gerak dan Lagu",
        quote:
            "Saya menjadi lebih berani bernyanyi dan tampil di depan teman-teman.",
        image: "/images/unit/mts/alumni/alumni-06.jpg",
    },
    {
        id: 7,
        name: "Ilham Maulana",
        graduationYear: "2023",
        currentSchool: "MTs NW Al Ikhlas Bagik Payung",
        achievement: "Aktif dalam Kegiatan Keagamaan",
        quote:
            "Pembiasaan ibadah di MTs NW Al Ikhlas membantu saya lebih disiplin dalam berdoa.",
        image: "/images/unit/mts/alumni/alumni-07.jpg",
    },
    {
        id: 8,
        name: "Aulia Rahma",
        graduationYear: "2023",
        currentSchool: "SD Negeri Suralaga",
        achievement: "Siswa Kreatif",
        quote:
            "Saya suka belajar sambil bermain dan membuat kerajinan bersama teman-teman.",
        image: "/images/unit/mts/alumni/alumni-08.jpg",
    },
];

const alumniJourney = [
    {
        id: 1,
        title: "Masa Pengenalan",
        description:
            "Peserta didik mulai mengenal lingkungan sekolah, guru, teman, dan kebiasaan belajar.",
        icon: Baby,
    },
    {
        id: 2,
        title: "Tumbuh dan Belajar",
        description:
            "Anak berkembang melalui kegiatan bermain, literasi, seni, agama, dan interaksi sosial.",
        icon: BookOpen,
    },
    {
        id: 3,
        title: "Pembentukan Karakter",
        description:
            "Nilai kemandirian, disiplin, tanggung jawab, percaya diri, dan akhlak mulia dibiasakan.",
        icon: Heart,
    },
    {
        id: 4,
        title: "Siap Melanjutkan",
        description:
            "Peserta didik dipersiapkan memasuki pendidikan dasar dengan kesiapan sosial dan emosional.",
        icon: GraduationCap,
    },
];

const alumniBenefits = [
    {
        id: 1,
        title: "Hubungan Kekeluargaan",
        description:
            "Alumni tetap menjadi bagian dari keluarga besar MTs NW Al Ikhlas Bagik Payung.",
        icon: Users,
    },
    {
        id: 2,
        title: "Informasi Kegiatan",
        description:
            "Alumni dan orang tua memperoleh informasi mengenai reuni dan kegiatan sekolah.",
        icon: MessageCircle,
    },
    {
        id: 3,
        title: "Berbagi Inspirasi",
        description:
            "Cerita perkembangan alumni menjadi motivasi bagi peserta didik dan orang tua.",
        icon: Sparkles,
    },
    {
        id: 4,
        title: "Silaturahmi",
        description:
            "Komunitas alumni membantu menjaga komunikasi antara sekolah, alumni, dan keluarga.",
        icon: HeartHandshake,
    },
];

const testimonials: ParentTestimonial[] = [
    {
        id: 1,
        parentName: "Ibu Nurhayati",
        childName: "Ahmad Fadli",
        graduationYear: "2026",
        testimonial:
            "Setelah belajar di MTs NW Al Ikhlas, anak kami menjadi lebih mandiri, berani berbicara, dan terbiasa berdoa sebelum melakukan kegiatan.",
        image: "/images/unit/mts/alumni/parent-01.jpg",
    },
    {
        id: 2,
        parentName: "Bapak Hasan",
        childName: "Siti Aisyah",
        graduationYear: "2026",
        testimonial:
            "Guru MTs NW Al Ikhlas sangat sabar dan komunikatif. Kami selalu mendapatkan informasi mengenai perkembangan anak.",
        image: "/images/unit/mts/alumni/parent-02.jpg",
    },
    {
        id: 3,
        parentName: "Ibu Mariani",
        childName: "Muhammad Rizki",
        graduationYear: "2025",
        testimonial:
            "Pembelajaran yang menyenangkan membuat anak kami senang pergi ke sekolah dan lebih percaya diri.",
        image: "/images/unit/mts/alumni/parent-03.jpg",
    },
];

const alumniActivities = [
    {
        id: 1,
        title: "Temu Alumni",
        description:
            "Kegiatan silaturahmi alumni, orang tua, guru, dan keluarga besar MTs NW Al Ikhlas.",
        image: "/images/unit/mts/alumni/activity-01.jpg",
    },
    {
        id: 2,
        title: "Kunjungan ke Sekolah",
        description:
            "Alumni berkunjung kembali untuk berbagi cerita dan mengikuti kegiatan bersama.",
        image: "/images/unit/mts/alumni/activity-02.jpg",
    },
    {
        id: 3,
        title: "Pentas dan Perayaan",
        description:
            "Alumni dilibatkan dalam kegiatan seni, perayaan hari besar, dan agenda sekolah.",
        image: "/images/unit/mts/alumni/activity-03.jpg",
    },
];

const initialFormData: AlumniFormData = {
    alumniName: "",
    graduationYear: "",
    currentSchool: "",
    parentName: "",
    phone: "",
    message: "",
};

export default function MTSAlumni() {
    const [activeYear, setActiveYear] =
        useState<GraduationYear>("Semua");

    const [formData, setFormData] =
        useState<AlumniFormData>(initialFormData);

    const [isSubmitted, setIsSubmitted] = useState(false);

    const filteredAlumni = useMemo(() => {
        if (activeYear === "Semua") {
            return alumniList;
        }

        return alumniList.filter(
            (alumni) => alumni.graduationYear === activeYear,
        );
    }, [activeYear]);

    const updateField = (
        field: keyof AlumniFormData,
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

    const handleSubmit = (
        event: FormEvent<HTMLFormElement>,
    ) => {
        event.preventDefault();

        setIsSubmitted(true);
        setFormData(initialFormData);
    };

    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[660px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mi01"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MI NW 01
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <GraduationCap size={17} />
                            Alumni MI NW 01
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Tumbuh Bersama,
                            <span className="block text-emerald-200">
                                Melangkah ke Masa Depan
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Alumni MI NW 01 Bagik Payung merupakan bagian dari
                            keluarga besar yang tumbuh dalam lingkungan
                            pendidikan islami, ramah anak, kreatif, dan penuh
                            kasih sayang.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#daftar-alumni"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Alumni
                                <ArrowRight size={18} />
                            </a>

                            <a
                                href="#pendataan-alumni"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Isi Data Alumni
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Silaturahmi",
                                "Berbagi inspirasi",
                                "Tumbuh bersama",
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
                                src="/images/unit/ra/alumni/hero-alumni.jpg"
                                alt="Alumni RA NW Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Users size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Keluarga Besar
                                    </p>
                                    <p className="font-black">
                                        Alumni MTs NW Al Ikhlas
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
                            MI NW 01
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Alumni
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {alumniStats.map((item) => {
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
                                src="/images/unit/ra/alumni/alumni-together.jpg"
                                alt="Kebersamaan alumni RA NW"
                                className="h-[520px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -right-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:right-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Star
                                        size={24}
                                        fill="currentColor"
                                    />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Awal dari Perjalanan
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Pengalaman di MTs NW Al Ikhlas Bagik Payung menjadi salah satu
                                        dasar penting untuk melanjutkan
                                        pendidikan.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Heart size={17} />
                            Keluarga Besar MTs NW Al Ikhlas
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Kenangan Masa Kecil yang Menjadi Dasar Masa Depan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Alumni MTs NW Al Ikhlas Bagik Payung telah melanjutkan
                            pendidikan ke berbagai sekolah dasar dan madrasah
                            ibtidaiyah dengan membawa kebiasaan baik yang
                            dipelajari sejak dini.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Nilai agama, kemandirian, kedisiplinan, keberanian,
                            kreativitas, dan kemampuan bersosialisasi menjadi
                            bagian dari bekal mereka saat memasuki jenjang
                            pendidikan berikutnya.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Terbiasa berdoa dan beribadah",
                                "Lebih mandiri dan percaya diri",
                                "Siap berinteraksi dengan lingkungan baru",
                                "Memiliki pengalaman belajar menyenangkan",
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

            {/* ALUMNI JOURNEY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Sparkles size={17} />
                            Perjalanan Alumni
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Dari Masa Pengenalan hingga Siap Melanjutkan
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Setiap alumni melalui proses tumbuh dan belajar yang
                            dirancang sesuai tahap perkembangan anak.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {alumniJourney.map((item, index) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.id}
                                    className="group relative rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <span className="absolute right-5 top-5 text-4xl font-black text-green-100">
                                        0{index + 1}
                                    </span>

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

            {/* ALUMNI LIST */}
            <section
                id="daftar-alumni"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <GraduationCap size={17} />
                                Profil Alumni
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Alumni MTs NW Al Ikhlas Bagik Payung
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Pilih tahun kelulusan untuk melihat profil dan
                                perkembangan alumni.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-slate-500">
                            Menampilkan {filteredAlumni.length} alumni
                        </p>
                    </div>

                    {/* FILTER */}
                    <div className="mt-10 flex gap-3 overflow-x-auto pb-3">
                        {alumniYears.map((year) => {
                            const isActive = activeYear === year;

                            return (
                                <button
                                    key={year}
                                    type="button"
                                    onClick={() => setActiveYear(year)}
                                    className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${isActive
                                        ? "border-green-700 bg-green-700 text-white shadow-lg"
                                        : "border-slate-200 bg-white text-slate-600 hover:border-green-300 hover:text-green-700"
                                        }`}
                                >
                                    <CalendarDays size={17} />

                                    {year === "Semua"
                                        ? "Semua Angkatan"
                                        : `Lulusan ${year}`}
                                </button>
                            );
                        })}
                    </div>

                    <div className="mt-10 grid gap-7 md:grid-cols-2 xl:grid-cols-4">
                        {filteredAlumni.map((alumni) => (
                            <article
                                key={alumni.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={alumni.image}
                                        alt={alumni.name}
                                        className="h-72 w-full object-cover object-top transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-x-0 bottom-0 h-32 bg-linear-to-t from-slate-950/85 to-transparent" />

                                    <span className="absolute left-5 top-5 rounded-full bg-green-700 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                                        Lulusan {alumni.graduationYear}
                                    </span>

                                    <div className="absolute inset-x-0 bottom-0 p-5">
                                        <h3 className="text-xl font-black text-white">
                                            {alumni.name}
                                        </h3>

                                        <p className="mt-1 text-sm font-semibold text-emerald-200">
                                            {alumni.currentSchool}
                                        </p>
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="flex items-start gap-3">
                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
                                            <Award size={20} />
                                        </div>

                                        <div>
                                            <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                                                Perkembangan
                                            </p>

                                            <p className="mt-1 text-sm font-black text-slate-800">
                                                {alumni.achievement}
                                            </p>
                                        </div>
                                    </div>

                                    <blockquote className="mt-5 border-l-3 border-green-500 pl-4 text-sm italic leading-7 text-slate-600">
                                        “{alumni.quote}”
                                    </blockquote>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filteredAlumni.length === 0 && (
                        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                            <GraduationCap
                                size={44}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-4 text-xl font-black text-slate-900">
                                Data Alumni Belum Tersedia
                            </h3>

                            <p className="mt-2 text-slate-500">
                                Data alumni untuk tahun ini belum dimasukkan.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* BENEFITS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Users size={17} />
                            Komunitas Alumni
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Menjaga Hubungan Setelah Lulus
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Komunitas alumni menjadi ruang untuk menjaga
                            silaturahmi dan berbagi informasi perkembangan
                            peserta didik.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {alumniBenefits.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.id}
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

            {/* TESTIMONIALS */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <MessageCircle size={17} />
                            Cerita Orang Tua
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Pengalaman Keluarga Alumni
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Cerita orang tua mengenai perkembangan anak setelah
                            mengikuti pendidikan di MI NW 01 Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 lg:grid-cols-3">
                        {testimonials.map((item) => (
                            <article
                                key={item.id}
                                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <div className="flex items-center gap-1 text-amber-500">
                                    {Array.from({ length: 5 }).map(
                                        (_, index) => (
                                            <Star
                                                key={index}
                                                size={18}
                                                fill="currentColor"
                                            />
                                        ),
                                    )}
                                </div>

                                <blockquote className="mt-6 text-base leading-8 text-slate-600">
                                    “{item.testimonial}”
                                </blockquote>

                                <div className="mt-7 flex items-center gap-4 border-t border-slate-100 pt-6">
                                    <img
                                        src={item.image}
                                        alt={item.parentName}
                                        className="h-13 w-13 rounded-2xl object-cover"
                                    />

                                    <div>
                                        <p className="font-black text-slate-900">
                                            {item.parentName}
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            Orang tua {item.childName}
                                        </p>

                                        <p className="mt-1 text-xs font-bold text-green-700">
                                            Alumni {item.graduationYear}
                                        </p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* ACTIVITIES */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                                <HeartHandshake size={17} />
                                Kegiatan Alumni
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Silaturahmi dan Kebersamaan
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Beberapa kegiatan yang mempertemukan alumni,
                                keluarga, guru, dan peserta didik.
                            </p>
                        </div>

                        <Link
                            to="/unit/ra/galeri"
                            className="inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Lihat Dokumentasi
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-7 lg:grid-cols-3">
                        {alumniActivities.map((item) => (
                            <article
                                key={item.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="overflow-hidden">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-black text-slate-900">
                                        {item.title}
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

            {/* QUOTE SECTION */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <GraduationCap size={17} />
                            Pesan untuk Alumni
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Teruslah Belajar, Berkarya, dan Menjadi Anak yang
                            Berakhlak Mulia
                        </h2>

                        <blockquote className="mt-7 border-l-4 border-emerald-300 pl-6 text-lg leading-9 text-emerald-50">
                            “MTs NW Al Ikhlas Bagik Payung akan selalu menjadi rumah awal
                            tempat anak-anak belajar, bermain, bertumbuh, dan
                            mengenal nilai-nilai kebaikan.”
                        </blockquote>

                        <div className="mt-9 space-y-4">
                            {[
                                "Rajin belajar dan membaca",
                                "Menjaga ibadah dan akhlak",
                                "Menghormati guru dan orang tua",
                                "Berani mencoba hal baru",
                                "Menjadi teman yang baik",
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

                    <div className="min-h-[520px]">
                        <img
                            src="/images/unit/ra/alumni/pesan-alumni.jpg"
                            alt="Pesan untuk alumni RA NW"
                            className="h-full min-h-[520px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* ALUMNI FORM */}
            <section
                id="pendataan-alumni"
                className="scroll-mt-24 bg-white px-6 py-24 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-50 shadow-xl lg:grid-cols-[0.75fr_1.25fr]">
                    <div className="bg-linear-to-br from-green-950 via-emerald-900 to-green-700 p-8 text-white sm:p-12">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Users size={17} />
                            Pendataan Alumni
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight">
                            Tetap Terhubung dengan Keluarga Besar MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-emerald-100">
                            Isi data alumni untuk membantu sekolah memperbarui
                            informasi lulusan dan menyampaikan agenda
                            silaturahmi.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <Mail size={21} />
                                </div>

                                <div>
                                    <p className="font-black">Email</p>
                                    <p className="mt-1 text-sm text-emerald-100">
                                        alumni@mtsnwbagikpayung.sch.id
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <MapPin size={21} />
                                </div>

                                <div>
                                    <p className="font-black">Sekretariat</p>

                                    <p className="mt-1 text-sm leading-6 text-emerald-100">
                                        MTs NW Al Ikhlas Bagik Payung, Kecamatan Suralaga,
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
                        <p className="text-sm font-bold text-green-700">
                            Formulir Alumni
                        </p>

                        <h3 className="mt-2 text-2xl font-black text-slate-900">
                            Lengkapi Data Alumni
                        </h3>

                        {isSubmitted && (
                            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4">
                                <CheckCircle2
                                    size={22}
                                    className="mt-0.5 shrink-0 text-green-700"
                                />

                                <div>
                                    <p className="font-black text-green-800">
                                        Data alumni berhasil dicatat
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-green-700">
                                        Formulir ini masih berupa simulasi.
                                        Hubungkan dengan backend agar data
                                        tersimpan di database.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="alumniName"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nama Alumni
                                </label>

                                <input
                                    id="alumniName"
                                    type="text"
                                    required
                                    value={formData.alumniName}
                                    onChange={(event) =>
                                        updateField(
                                            "alumniName",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Masukkan nama lengkap alumni"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="graduationYear"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Tahun Lulus
                                </label>

                                <input
                                    id="graduationYear"
                                    type="number"
                                    min="2000"
                                    max="2100"
                                    required
                                    value={formData.graduationYear}
                                    onChange={(event) =>
                                        updateField(
                                            "graduationYear",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Contoh: 2026"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
                                <label
                                    htmlFor="currentSchool"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Sekolah Sekarang
                                </label>

                                <input
                                    id="currentSchool"
                                    type="text"
                                    required
                                    value={formData.currentSchool}
                                    onChange={(event) =>
                                        updateField(
                                            "currentSchool",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Nama sekolah saat ini"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div>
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
                                    placeholder="Nama orang tua atau wali"
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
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
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="message"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Cerita atau Pesan Alumni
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
                                    placeholder="Tuliskan perkembangan atau kenangan selama belajar di RA NW"
                                    className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-4 font-black text-white shadow-lg transition hover:bg-green-800 sm:w-auto"
                        >
                            <Send size={19} />
                            Kirim Data Alumni
                        </button>
                    </form>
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
                                Bergabung Bersama Keluarga MTs NW Al Ikhlas
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Mulai Perjalanan Pendidikan Putra-Putri Anda
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Berikan pengalaman pendidikan awal yang islami,
                                menyenangkan, dan bermakna bersama MTs NW Al Ikhlas Bagik
                                Payung.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <Link
                                to="/unit/mts/ppdb"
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