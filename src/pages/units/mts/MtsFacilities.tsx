// src/pages/unit/ra/RAFacilities.tsx

import {
    ArrowLeft,
    ArrowRight,
    Baby,
    BookOpen,
    Building2,
    CheckCircle2,
    Fence,
    GraduationCap,
    Image,
    Library,
    MonitorPlay,
    Palette,
    School,
    ShieldCheck,
    Sparkles,
    Trees,
    Users,
} from "lucide-react";
import { Link } from "react-router-dom";

interface Facility {
    id: number;
    title: string;
    category: string;
    description: string;
    image: string;
    features: string[];
    icon: typeof School;
}

const facilityStats = [
    {
        id: 1,
        value: "6",
        label: "Ruang Belajar",
        icon: School,
    },
    {
        id: 2,
        value: "2",
        label: "Area Bermain",
        icon: Baby,
    },
    {
        id: 3,
        value: "1",
        label: "Perpustakaan Mini",
        icon: Library,
    },
    {
        id: 4,
        value: "100%",
        label: "Ramah Anak",
        icon: ShieldCheck,
    },
];

const facilities: Facility[] = [
    {
        id: 1,
        title: "Ruang Kelas",
        category: "Fasilitas Utama",
        description:
            "Ruang kelas yang bersih, terang, nyaman, dan ditata sesuai kebutuhan pembelajaran anak usia dini.",
        image: "/images/unit/mts/facilities/ruang-kelas.jpg",
        features: [
            "Pencahayaan dan ventilasi baik",
            "Meja dan kursi ramah anak",
            "Media pembelajaran menarik",
            "Area pajangan hasil karya",
        ],
        icon: School,
    },
    {
        id: 2,
        title: "Area Bermain Luar Ruangan",
        category: "Area Bermain",
        description:
            "Area bermain untuk mengembangkan kemampuan motorik, keberanian, kerja sama, dan interaksi sosial anak.",
        image: "/images/unit/mts/facilities/area-bermain-luar.jpg",
        features: [
            "Permainan motorik kasar",
            "Lingkungan terbuka",
            "Area aman dan terpantau",
            "Kegiatan eksplorasi",
        ],
        icon: Trees,
    },
    {
        id: 3,
        title: "Area Bermain Dalam Ruangan",
        category: "Area Bermain",
        description:
            "Ruang bermain edukatif yang digunakan saat kegiatan kelompok, permainan konstruktif, dan eksplorasi.",
        image: "/images/unit/mts/facilities/area-bermain-dalam.jpg",
        features: [
            "Permainan edukatif",
            "Balok dan permainan konstruksi",
            "Area bermain peran",
            "Alat permainan sesuai usia",
        ],
        icon: Baby,
    },
    {
        id: 4,
        title: "Perpustakaan Mini",
        category: "Literasi",
        description:
            "Sudut baca yang menyediakan buku cerita bergambar, buku islami, dan bahan literasi anak.",
        image: "/images/unit/mts/facilities/perpustakaan-mini.jpg",
        features: [
            "Buku cerita bergambar",
            "Buku pendidikan islami",
            "Rak buku ramah anak",
            "Kegiatan membaca bersama",
        ],
        icon: Library,
    },
    {
        id: 5,
        title: "Ruang Multimedia",
        category: "Teknologi Pendidikan",
        description:
            "Fasilitas multimedia sederhana untuk mendukung pembelajaran audio visual yang menarik dan interaktif.",
        image: "/images/unit/mts/facilities/ruang-multimedia.jpg",
        features: [
            "Televisi atau proyektor",
            "Audio pembelajaran",
            "Video edukatif",
            "Materi pembelajaran digital",
        ],
        icon: MonitorPlay,
    },
    {
        id: 6,
        title: "Ruang Kreativitas",
        category: "Seni dan Keterampilan",
        description:
            "Ruang kegiatan seni yang digunakan untuk menggambar, mewarnai, melipat, dan membuat karya sederhana.",
        image: "/images/unit/mts/facilities/ruang-kreativitas.jpg",
        features: [
            "Peralatan menggambar",
            "Bahan kerajinan anak",
            "Area pajangan karya",
            "Kegiatan seni terarah",
        ],
        icon: Palette,
    },
];

const supportingFacilities = [
    {
        id: 1,
        title: "Ruang Kepala MTs NW Al Ikhlas",
        description:
            "Ruang pengelolaan sekolah dan pelayanan administrasi pendidikan.",
        icon: Building2,
    },
    {
        id: 2,
        title: "Ruang Guru",
        description:
            "Ruang kerja, diskusi, dan persiapan kegiatan pembelajaran guru.",
        icon: Users,
    },
    {
        id: 3,
        title: "Toilet Ramah Anak",
        description:
            "Toilet yang bersih, mudah digunakan, dan disesuaikan dengan kebutuhan anak.",
        icon: ShieldCheck,
    },
    {
        id: 4,
        title: "Tempat Ibadah",
        description:
            "Area untuk praktik ibadah, doa bersama, dan pembiasaan keagamaan.",
        icon: BookOpen,
    },
    {
        id: 5,
        title: "Halaman Sekolah",
        description:
            "Halaman untuk kegiatan upacara, senam, bermain, dan aktivitas bersama.",
        icon: Fence,
    },
    {
        id: 6,
        title: "Area Penjemputan",
        description:
            "Area yang membantu proses pengantaran dan penjemputan peserta didik.",
        icon: GraduationCap,
    },
];

const safetyStandards = [
    "Area sekolah berada dalam pengawasan guru",
    "Peralatan bermain diperiksa secara berkala",
    "Ruang kelas memiliki pencahayaan dan ventilasi baik",
    "Perabot menggunakan ukuran yang sesuai untuk anak",
    "Lingkungan sekolah dijaga tetap bersih",
    "Akses keluar dan masuk sekolah dikendalikan",
];

const galleryImages = [
    {
        id: 1,
        title: "Ruang Belajar",
        image: "/images/unit/mts/facilities/gallery-01.jpg",
    },
    {
        id: 2,
        title: "Kegiatan Bermain",
        image: "/images/unit/mts/facilities/gallery-02.jpg",
    },
    {
        id: 3,
        title: "Sudut Baca",
        image: "/images/unit/mts/facilities/gallery-03.jpg",
    },
    {
        id: 4,
        title: "Kegiatan Seni",
        image: "/images/unit/mts/facilities/gallery-04.jpg",
    },
    {
        id: 5,
        title: "Halaman Sekolah",
        image: "/images/unit/mts/facilities/gallery-05.jpg",
    },
    {
        id: 6,
        title: "Media Pembelajaran",
        image: "/images/unit/mts/facilities/gallery-06.jpg",
    },
];

export default function MTSFacilities() {
    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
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
                            <Building2 size={17} />
                            Sarana dan Prasarana
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Lingkungan Belajar
                            <span className="block text-emerald-200">
                                Aman dan Ramah Anak
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            MTs NW Al Ikhlas Bagik Payung menyediakan fasilitas pendidikan
                            yang mendukung kegiatan belajar, bermain,
                            berinteraksi, serta mengembangkan kreativitas
                            peserta didik.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#fasilitas-utama"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Fasilitas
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
                            {[
                                "Aman dan nyaman",
                                "Bersih dan tertata",
                                "Mendukung kreativitas",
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
                                src="/images/unit/mts/facilities/hero-facilities.jpg"
                                alt="Fasilitas MTs NW Al Ikhlas Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <ShieldCheck size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Lingkungan
                                    </p>
                                    <p className="font-black">
                                        Aman dan Terawat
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
                            Fasilitas
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {facilityStats.map((item) => {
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
                                src="/images/unit/mts/facilities/lingkungan-sekolah.jpg"
                                alt="Lingkungan MTs NW Al Ikhlas Bagik Payung"
                                className="h-[520px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute -bottom-8 -right-3 max-w-sm rounded-3xl border border-slate-100 bg-white p-6 shadow-xl sm:right-8">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-600">
                                    <Sparkles size={24} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        Nyaman untuk Belajar
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Setiap ruang disiapkan untuk membantu
                                        anak belajar dan bermain dengan bahagia.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <School size={17} />
                            Lingkungan Pendidikan
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Fasilitas yang Mendukung Perkembangan Anak
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Fasilitas MTs NW Al Ikhlas Bagik Payung dirancang untuk
                            mendukung pembelajaran yang aktif, kreatif,
                            menyenangkan, dan sesuai dengan tahap perkembangan
                            anak.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Selain ruang belajar, tersedia area bermain, media
                            pembelajaran, sudut literasi, serta fasilitas
                            pendukung lain yang membantu kegiatan pendidikan
                            berlangsung secara optimal.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Perabot sesuai ukuran anak",
                                "Media pembelajaran edukatif",
                                "Ruang bersih dan nyaman",
                                "Area bermain terpantau",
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

            {/* MAIN FACILITIES */}
            <section
                id="fasilitas-utama"
                className="scroll-mt-24 bg-white px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Building2 size={17} />
                            Fasilitas Utama
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Sarana Pembelajaran MTs NW Al Ikhlas
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Fasilitas utama yang digunakan peserta didik dalam
                            kegiatan belajar, bermain, membaca, dan berkreasi.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-8 lg:grid-cols-2">
                        {facilities.map((facility) => {
                            const Icon = facility.icon;

                            return (
                                <article
                                    key={facility.id}
                                    className="group overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-50 transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="relative overflow-hidden">
                                        <img
                                            src={facility.image}
                                            alt={facility.title}
                                            className="h-72 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-80"
                                        />

                                        <div className="absolute left-5 top-5 inline-flex items-center gap-2 rounded-full bg-white/90 px-4 py-2 text-xs font-bold text-green-700 shadow-lg backdrop-blur-md">
                                            <Icon size={16} />
                                            {facility.category}
                                        </div>
                                    </div>

                                    <div className="p-7">
                                        <h3 className="text-2xl font-black text-slate-900">
                                            {facility.title}
                                        </h3>

                                        <p className="mt-3 leading-7 text-slate-600">
                                            {facility.description}
                                        </p>

                                        <div className="mt-6 grid gap-3 sm:grid-cols-2">
                                            {facility.features.map(
                                                (feature) => (
                                                    <div
                                                        key={feature}
                                                        className="flex items-start gap-3"
                                                    >
                                                        <CheckCircle2
                                                            size={18}
                                                            className="mt-0.5 shrink-0 text-green-600"
                                                        />

                                                        <p className="text-sm font-semibold text-slate-700">
                                                            {feature}
                                                        </p>
                                                    </div>
                                                ),
                                            )}
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* SUPPORTING FACILITIES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="grid items-end gap-8 lg:grid-cols-[1fr_0.7fr]">
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <School size={17} />
                                Fasilitas Pendukung
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Mendukung Kelancaran Pelayanan Pendidikan
                            </h2>
                        </div>

                        <p className="leading-8 text-slate-600">
                            Sarana pendukung membantu pengelolaan sekolah,
                            kegiatan guru, kebersihan, keamanan, serta pelayanan
                            bagi peserta didik dan orang tua.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {supportingFacilities.map((item) => {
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

            {/* SAFETY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <ShieldCheck size={17} />
                            Keamanan dan Kenyamanan
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Standar Lingkungan yang Aman untuk Peserta Didik
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Keamanan, kebersihan, dan kenyamanan menjadi bagian
                            penting dalam pengelolaan sarana dan prasarana MTs NW Al Ikhlas
                            Bagik Payung.
                        </p>

                        <div className="mt-9 grid gap-4">
                            {safetyStandards.map((item) => (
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

                    <div className="min-h-[540px]">
                        <img
                            src="/images/unit/mts/facilities/keamanan-sekolah.jpg"
                            alt="Lingkungan aman MTs NW Al Ikhlas Bagik Payung"
                            className="h-full min-h-[540px] w-full object-cover"
                        />
                    </div>
                </div>
            </section>

            {/* GALLERY */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <Image size={17} />
                                Galeri Fasilitas
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Suasana Lingkungan MTs NW Al Ikhlas
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Dokumentasi ruang belajar, area bermain, media
                                pembelajaran, dan kegiatan peserta didik.
                            </p>
                        </div>

                        <Link
                            to="/unit/mi01/galeri"
                            className="inline-flex items-center gap-2 font-bold text-green-700"
                        >
                            Lihat Galeri Lengkap
                            <ArrowRight size={18} />
                        </Link>
                    </div>

                    <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {galleryImages.map((item) => (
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

            {/* MAINTENANCE */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                        <img
                            src="/images/unit/ra/facilities/perawatan-fasilitas.jpg"
                            alt="Perawatan fasilitas MI NW 01"
                            className="h-[500px] w-full object-cover"
                        />
                    </div>

                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Sparkles size={17} />
                            Perawatan Berkala
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Menjaga Fasilitas Tetap Bersih dan Layak Digunakan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Fasilitas sekolah diperiksa, dibersihkan, dan
                            dirawat secara berkala agar tetap aman serta nyaman
                            digunakan peserta didik.
                        </p>

                        <div className="mt-8 space-y-4">
                            {[
                                "Pembersihan ruang belajar setiap hari",
                                "Pemeriksaan alat permainan secara berkala",
                                "Penataan media pembelajaran",
                                "Perbaikan fasilitas yang mengalami kerusakan",
                                "Pengawasan kebersihan toilet dan halaman",
                            ].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-start gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4"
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

            {/* CTA */}
            <section className="px-6 py-24 lg:px-8">
                <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-r from-green-800 via-emerald-700 to-green-600 px-7 py-14 text-white shadow-2xl sm:px-12 lg:px-16">
                    <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-20 left-20 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />

                    <div className="relative flex flex-col justify-between gap-10 lg:flex-row lg:items-center">
                        <div className="max-w-3xl">
                            <p className="font-bold text-emerald-200">
                                Kunjungi MTs NW Al Ikhlas Bagik Payung
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Lihat Langsung Lingkungan Belajar Anak
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Hubungi kami untuk mendapatkan informasi
                                mengenai fasilitas, program pendidikan, dan
                                penerimaan peserta didik baru.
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