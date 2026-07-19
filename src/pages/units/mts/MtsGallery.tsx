// src/pages/unit/ra/RAGallery.tsx

import { useMemo, useState } from "react";
import {
    ArrowLeft,
    ArrowRight,
    Baby,
    BookOpen,
    CalendarDays,
    Camera,
    CheckCircle2,
    ChevronLeft,
    ChevronRight,
    Image as ImageIcon,
    Maximize2,
    Music2,
    Palette,
    Play,
    School,
    Sparkles,
    Users,
    X,
} from "lucide-react";
import { Link } from "react-router-dom";

type GalleryCategory =
    | "Semua"
    | "Pembelajaran"
    | "Keagamaan"
    | "Kreativitas"
    | "Kegiatan"
    | "Fasilitas";

interface GalleryItem {
    id: number;
    title: string;
    category: Exclude<GalleryCategory, "Semua">;
    description: string;
    date: string;
    image: string;
}

interface VideoItem {
    id: number;
    title: string;
    description: string;
    thumbnail: string;
    duration: string;
    videoUrl: string;
}

const galleryCategories: GalleryCategory[] = [
    "Semua",
    "Pembelajaran",
    "Keagamaan",
    "Kreativitas",
    "Kegiatan",
    "Fasilitas",
];

const galleryStats = [
    {
        id: 1,
        value: "100+",
        label: "Dokumentasi Foto",
        icon: Camera,
    },
    {
        id: 2,
        value: "20+",
        label: "Kegiatan Sekolah",
        icon: CalendarDays,
    },
    {
        id: 3,
        value: "6",
        label: "Kategori Galeri",
        icon: ImageIcon,
    },
    {
        id: 4,
        value: "12+",
        label: "Video Kegiatan",
        icon: Play,
    },
];

const galleryItems: GalleryItem[] = [
    {
        id: 1,
        title: "Belajar Mengenal Huruf",
        category: "Pembelajaran",
        description:
            "Peserta didik belajar mengenal huruf melalui media gambar dan permainan edukatif.",
        date: "12 Januari 2026",
        image: "/images/unit/mts/gallery/gallery-01.jpg",
    },
    {
        id: 2,
        title: "Praktik Wudu Bersama",
        category: "Keagamaan",
        description:
            "Kegiatan pembiasaan praktik wudu untuk mengenalkan tata cara bersuci sejak dini.",
        date: "18 Januari 2026",
        image: "/images/unit/mts/gallery/gallery-02.jpg",
    },
    {
        id: 3,
        title: "Kegiatan Mewarnai",
        category: "Kreativitas",
        description:
            "Peserta didik mengembangkan kreativitas dan koordinasi motorik melalui kegiatan mewarnai.",
        date: "25 Januari 2026",
        image: "/images/unit/mts/gallery/gallery-03.jpg",
    },
    {
        id: 4,
        title: "Senam Pagi Ceria",
        category: "Kegiatan",
        description:
            "Kegiatan senam pagi untuk menjaga kesehatan dan meningkatkan semangat belajar.",
        date: "2 Februari 2026",
        image: "/images/unit/mts/gallery/gallery-04.jpg",
    },
    {
        id: 5,
        title: "Ruang Kelas Ramah Anak",
        category: "Fasilitas",
        description:
            "Ruang kelas ditata dengan nyaman, cerah, dan dilengkapi media pembelajaran anak.",
        date: "8 Februari 2026",
        image: "/images/unit/mts/gallery/gallery-05.jpg",
    },
    {
        id: 6,
        title: "Belajar Mengenal Angka",
        category: "Pembelajaran",
        description:
            "Pembelajaran numerasi dasar melalui permainan angka dan benda konkret.",
        date: "14 Februari 2026",
        image: "/images/unit/mts/gallery/gallery-06.jpg",
    },
    {
        id: 7,
        title: "Hafalan Surah Pendek",
        category: "Keagamaan",
        description:
            "Kegiatan hafalan surah pendek yang dilakukan secara bertahap dan menyenangkan.",
        date: "20 Februari 2026",
        image: "/images/unit/mts/gallery/gallery-07.jpg",
    },
    {
        id: 8,
        title: "Membuat Kerajinan Tangan",
        category: "Kreativitas",
        description:
            "Peserta didik membuat karya sederhana menggunakan bahan yang aman dan mudah ditemukan.",
        date: "28 Februari 2026",
        image: "/images/unit/mts/gallery/gallery-08.jpg",
    },
    {
        id: 9,
        title: "Pentas Seni Anak",
        category: "Kegiatan",
        description:
            "Penampilan gerak dan lagu untuk melatih keberanian serta rasa percaya diri peserta didik.",
        date: "5 Maret 2026",
        image: "/images/unit/mts/gallery/gallery-09.jpg",
    },
    {
        id: 10,
        title: "Area Bermain Luar Ruangan",
        category: "Fasilitas",
        description:
            "Area bermain digunakan untuk mengembangkan kemampuan motorik dan interaksi sosial anak.",
        date: "11 Maret 2026",
        image: "/images/unit/mts/gallery/gallery-10.jpg",
    },
    {
        id: 11,
        title: "Belajar Mengenal Lingkungan",
        category: "Pembelajaran",
        description:
            "Peserta didik mengamati tumbuhan dan lingkungan sekolah melalui kegiatan eksplorasi.",
        date: "16 Maret 2026",
        image: "/images/unit/mts/gallery/gallery-11.jpg",
    },
    {
        id: 12,
        title: "Doa Bersama",
        category: "Keagamaan",
        description:
            "Pembiasaan doa bersama sebelum dan setelah kegiatan pembelajaran.",
        date: "22 Maret 2026",
        image: "/images/unit/mts/gallery/gallery-12.jpg",
    },
    {
        id: 13,
        title: "Kegiatan Melipat Kertas",
        category: "Kreativitas",
        description:
            "Kegiatan melipat kertas untuk mengembangkan ketelitian dan keterampilan motorik halus.",
        date: "29 Maret 2026",
        image: "/images/unit/mts/gallery/gallery-13.jpg",
    },
    {
        id: 14,
        title: "Kunjungan Edukasi",
        category: "Kegiatan",
        description:
            "Kegiatan belajar di luar kelas untuk memberikan pengalaman langsung kepada peserta didik.",
        date: "4 April 2026",
        image: "/images/unit/mts/gallery/gallery-14.jpg",
    },
    {
        id: 15,
        title: "Perpustakaan Mini",
        category: "Fasilitas",
        description:
            "Sudut baca yang menyediakan buku cerita, buku islami, dan bacaan bergambar.",
        date: "10 April 2026",
        image: "/images/unit/mts/gallery/gallery-15.jpg",
    },
];

const featuredGallery = [
    {
        id: 1,
        title: "Keceriaan Belajar Bersama",
        description:
            "Suasana pembelajaran yang aktif, hangat, dan menyenangkan bagi peserta didik.",
        image: "/images/unit/mts/gallery/featured-01.jpg",
    },
    {
        id: 2,
        title: "Pembiasaan Nilai Islami",
        description:
            "Kegiatan keagamaan menjadi bagian penting dalam aktivitas harian peserta didik.",
        image: "/images/unit/mts/gallery/featured-02.jpg",
    },
    {
        id: 3,
        title: "Mengembangkan Kreativitas",
        description:
            "Peserta didik diberi ruang untuk berkarya, berekspresi, dan mengembangkan imajinasi.",
        image: "/images/unit/mts/gallery/featured-03.jpg",
    },
];

const videos: VideoItem[] = [
    {
        id: 1,
        title: "Profil MTs NW Al Ikhlas Bagik Payung",
        description:
            "Mengenal lingkungan sekolah, program pembelajaran, dan kegiatan peserta didik.",
        thumbnail: "/images/unit/mts/gallery/video-01.jpg",
        duration: "04:25",
        videoUrl: "#",
    },
    {
        id: 2,
        title: "Kegiatan Belajar Sambil Bermain",
        description:
            "Dokumentasi kegiatan pembelajaran aktif dan menyenangkan di dalam kelas.",
        thumbnail: "/images/unit/mts/gallery/video-02.jpg",
        duration: "03:18",
        videoUrl: "#",
    },
    {
        id: 3,
        title: "Pentas Seni Peserta Didik",
        description:
            "Penampilan gerak, lagu, dan kreativitas peserta didik MTs NW Al Ikhlas Bagik Payung.",
        thumbnail: "/images/unit/mts/gallery/video-03.jpg",
        duration: "05:42",
        videoUrl: "#",
    },
];

function getCategoryIcon(category: GalleryCategory) {
    switch (category) {
        case "Pembelajaran":
            return BookOpen;
        case "Keagamaan":
            return School;
        case "Kreativitas":
            return Palette;
        case "Kegiatan":
            return Users;
        case "Fasilitas":
            return ImageIcon;
        default:
            return Sparkles;
    }
}

export default function MTSGallery() {
    const [activeCategory, setActiveCategory] =
        useState<GalleryCategory>("Semua");

    const [selectedImage, setSelectedImage] =
        useState<GalleryItem | null>(null);

    const filteredGallery = useMemo(() => {
        if (activeCategory === "Semua") {
            return galleryItems;
        }

        return galleryItems.filter(
            (item) => item.category === activeCategory,
        );
    }, [activeCategory]);

    const selectedIndex = selectedImage
        ? filteredGallery.findIndex(
            (item) => item.id === selectedImage.id,
        )
        : -1;

    const showPreviousImage = () => {
        if (filteredGallery.length === 0) {
            return;
        }

        const previousIndex =
            selectedIndex <= 0
                ? filteredGallery.length - 1
                : selectedIndex - 1;

        setSelectedImage(filteredGallery[previousIndex]);
    };

    const showNextImage = () => {
        if (filteredGallery.length === 0) {
            return;
        }

        const nextIndex =
            selectedIndex >= filteredGallery.length - 1
                ? 0
                : selectedIndex + 1;

        setSelectedImage(filteredGallery[nextIndex]);
    };

    return (
        <main className="min-h-screen bg-slate-50">
            {/* HERO */}
            <section className="relative isolate overflow-hidden bg-linear-to-br from-green-950 via-emerald-900 to-green-700 text-white">
                <div className="absolute -left-24 top-20 -z-10 h-80 w-80 rounded-full bg-emerald-400/20 blur-3xl" />
                <div className="absolute -right-24 bottom-0 -z-10 h-96 w-96 rounded-full bg-lime-300/15 blur-3xl" />

                <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mts"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <Camera size={17} />
                            Galeri MTs NW Al Ikhlas
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Momen Belajar,
                            <span className="block text-emerald-200">
                                Bermain, dan Berkarya
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Dokumentasi kegiatan pembelajaran, keagamaan,
                            kreativitas, fasilitas, dan berbagai momen berharga
                            peserta didik MTs NW Al Ikhlas Bagik Payung.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#galeri-foto"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Lihat Galeri
                                <ArrowRight size={18} />
                            </a>

                            <Link
                                to="/unit/mts/profil"
                                className="inline-flex items-center justify-center rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                Profil MI NW 01
                            </Link>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Foto kegiatan",
                                "Video dokumentasi",
                                "Momen peserta didik",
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
                                src="/images/unit/mts/gallery/hero-gallery.jpg"
                                alt="Galeri RA NW Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Camera size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Dokumentasi
                                    </p>

                                    <p className="font-black">
                                        Cerita dalam Gambar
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
                            Galeri
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {galleryStats.map((item) => {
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
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Sparkles size={17} />
                            Cerita Kegiatan
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Mengabadikan Proses Tumbuh dan Belajar Anak
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Setiap kegiatan peserta didik menjadi bagian dari
                            perjalanan perkembangan mereka. Galeri ini
                            menampilkan proses belajar, bermain, beribadah,
                            berkreasi, dan berinteraksi.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Dokumentasi juga menjadi media informasi bagi orang
                            tua untuk mengenal lebih dekat suasana pembelajaran
                            dan berbagai aktivitas di MTs NW Al Ikhlas Bagik Payung.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Pembelajaran aktif",
                                "Pembiasaan keagamaan",
                                "Kegiatan seni dan kreativitas",
                                "Dokumentasi fasilitas sekolah",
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

                    <div className="grid grid-cols-2 gap-4">
                        <div className="overflow-hidden rounded-[2rem]">
                            <img
                                src="/images/unit/mts/gallery/intro-01.jpg"
                                alt="Kegiatan belajar MTs NW Al Ikhlas"
                                className="h-[430px] w-full object-cover"
                            />
                        </div>

                        <div className="space-y-4 pt-10">
                            <div className="overflow-hidden rounded-[2rem]">
                                <img
                                    src="/images/unit/mts/gallery/intro-02.jpg"
                                    alt="Kegiatan bermain MTs NW Al Ikhlas"
                                    className="h-[205px] w-full object-cover"
                                />
                            </div>

                            <div className="overflow-hidden rounded-[2rem]">
                                <img
                                    src="/images/unit/mts/gallery/intro-03.jpg"
                                    alt="Kegiatan kreativitas MTs NW Al Ikhlas"
                                    className="h-[205px] w-full object-cover"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FEATURED GALLERY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Camera size={17} />
                            Galeri Pilihan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Momen Terbaik MTs NW Al Ikhlas Bagik Payung
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Beberapa dokumentasi pilihan yang menggambarkan
                            suasana belajar dan kegiatan peserta didik.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 lg:grid-cols-3">
                        {featuredGallery.map((item, index) => (
                            <article
                                key={item.id}
                                className={`group relative overflow-hidden rounded-[2rem] ${index === 0
                                    ? "lg:col-span-2 lg:row-span-2"
                                    : ""
                                    }`}
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className={`w-full object-cover transition duration-700 group-hover:scale-105 ${index === 0
                                        ? "h-[500px]"
                                        : "h-[235px]"
                                        }`}
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-7">
                                    <h3 className="text-2xl font-black text-white">
                                        {item.title}
                                    </h3>

                                    <p className="mt-2 max-w-xl text-sm leading-7 text-slate-200">
                                        {item.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* PHOTO GALLERY */}
            <section
                id="galeri-foto"
                className="scroll-mt-24 px-6 py-24 lg:px-8"
            >
                <div className="mx-auto max-w-7xl">
                    <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
                        <div className="max-w-2xl">
                            <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                                <ImageIcon size={17} />
                                Galeri Foto
                            </span>

                            <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                                Dokumentasi Kegiatan MTs NW Al Ikhlas
                            </h2>

                            <p className="mt-4 leading-8 text-slate-600">
                                Pilih kategori untuk menampilkan dokumentasi
                                sesuai kegiatan yang ingin dilihat.
                            </p>
                        </div>

                        <p className="text-sm font-semibold text-slate-500">
                            Menampilkan {filteredGallery.length} foto
                        </p>
                    </div>

                    {/* CATEGORY FILTER */}
                    <div className="mt-10 flex gap-3 overflow-x-auto pb-3">
                        {galleryCategories.map((category) => {
                            const Icon = getCategoryIcon(category);
                            const isActive = activeCategory === category;

                            return (
                                <button
                                    key={category}
                                    type="button"
                                    onClick={() =>
                                        setActiveCategory(category)
                                    }
                                    className={`inline-flex shrink-0 items-center gap-2 rounded-2xl border px-5 py-3 text-sm font-bold transition ${isActive
                                        ? "border-green-700 bg-green-700 text-white shadow-lg"
                                        : "border-slate-200 bg-white text-slate-600 hover:border-green-300 hover:text-green-700"
                                        }`}
                                >
                                    <Icon size={17} />
                                    {category}
                                </button>
                            );
                        })}
                    </div>

                    {/* GALLERY GRID */}
                    <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
                        {filteredGallery.map((item) => (
                            <article
                                key={item.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                            >
                                <button
                                    type="button"
                                    onClick={() => setSelectedImage(item)}
                                    className="relative block w-full overflow-hidden text-left"
                                >
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="h-72 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-slate-950/0 transition group-hover:bg-slate-950/25" />

                                    <div className="absolute right-5 top-5 flex h-11 w-11 translate-y-2 items-center justify-center rounded-xl bg-white/90 text-green-700 opacity-0 shadow-lg backdrop-blur-sm transition group-hover:translate-y-0 group-hover:opacity-100">
                                        <Maximize2 size={21} />
                                    </div>

                                    <span className="absolute bottom-5 left-5 rounded-full bg-green-700 px-3 py-1.5 text-xs font-bold text-white shadow-lg">
                                        {item.category}
                                    </span>
                                </button>

                                <div className="p-6">
                                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                                        <CalendarDays size={15} />
                                        {item.date}
                                    </div>

                                    <h3 className="mt-3 text-xl font-black text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setSelectedImage(item)
                                        }
                                        className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-green-700"
                                    >
                                        Lihat Foto
                                        <ArrowRight size={16} />
                                    </button>
                                </div>
                            </article>
                        ))}
                    </div>

                    {filteredGallery.length === 0 && (
                        <div className="mt-10 rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
                            <ImageIcon
                                size={42}
                                className="mx-auto text-slate-300"
                            />

                            <h3 className="mt-4 text-xl font-black text-slate-900">
                                Belum Ada Foto
                            </h3>

                            <p className="mt-2 text-slate-500">
                                Dokumentasi pada kategori ini belum tersedia.
                            </p>
                        </div>
                    )}
                </div>
            </section>

            {/* VIDEO GALLERY */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Play size={17} />
                            Video Kegiatan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Dokumentasi dalam Bentuk Video
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Saksikan suasana pembelajaran, kegiatan sekolah, dan
                            penampilan peserta didik MTs NW Al Ikhlas Bagik Payung.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-7 lg:grid-cols-3">
                        {videos.map((video) => (
                            <article
                                key={video.id}
                                className="group overflow-hidden rounded-3xl border border-slate-200 bg-slate-50 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                            >
                                <div className="relative overflow-hidden">
                                    <img
                                        src={video.thumbnail}
                                        alt={video.title}
                                        className="h-64 w-full object-cover transition duration-500 group-hover:scale-105"
                                    />

                                    <div className="absolute inset-0 bg-slate-950/25" />

                                    <a
                                        href={video.videoUrl}
                                        aria-label={`Putar ${video.title}`}
                                        className="absolute left-1/2 top-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-green-700 shadow-xl transition group-hover:scale-110"
                                    >
                                        <Play
                                            size={28}
                                            fill="currentColor"
                                        />
                                    </a>

                                    <span className="absolute bottom-4 right-4 rounded-lg bg-slate-950/75 px-2.5 py-1 text-xs font-bold text-white">
                                        {video.duration}
                                    </span>
                                </div>

                                <div className="p-6">
                                    <h3 className="text-xl font-black text-slate-900">
                                        {video.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {video.description}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </section>

            {/* DOCUMENTATION VALUES */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 text-white shadow-2xl lg:grid-cols-2">
                    <div className="p-8 sm:p-12 lg:p-16">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Camera size={17} />
                            Makna Dokumentasi
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">
                            Setiap Foto Menyimpan Cerita Perkembangan Anak
                        </h2>

                        <p className="mt-6 leading-8 text-emerald-100">
                            Dokumentasi bukan hanya menampilkan kegiatan, tetapi
                            juga menjadi rekaman proses belajar dan tumbuh
                            kembang peserta didik.
                        </p>

                        <div className="mt-9 space-y-4">
                            {[
                                "Mendokumentasikan proses pembelajaran",
                                "Merekam perkembangan kreativitas anak",
                                "Memberikan informasi kepada orang tua",
                                "Mengabadikan kegiatan dan prestasi",
                                "Menjadi arsip perjalanan sekolah",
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
                            src="/images/unit/mts/gallery/dokumentasi-anak.jpg"
                            alt="Dokumentasi perkembangan peserta didik"
                            className="h-full min-h-[520px] w-full object-cover"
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
                                Bergabung Bersama Kami
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Ciptakan Momen Belajar Bersama MTs NW Al Ikhlas
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Daftarkan putra-putri Anda untuk belajar,
                                bermain, berkarya, dan tumbuh dalam lingkungan
                                pendidikan yang islami dan ramah anak.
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

            {/* LIGHTBOX */}
            {selectedImage && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="Pratinjau gambar"
                    className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/90 p-4 backdrop-blur-sm"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        aria-label="Tutup gambar"
                        className="absolute right-5 top-5 flex h-12 w-12 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
                    >
                        <X size={25} />
                    </button>

                    <button
                        type="button"
                        onClick={showPreviousImage}
                        aria-label="Gambar sebelumnya"
                        className="absolute left-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:left-6"
                    >
                        <ChevronLeft size={28} />
                    </button>

                    <button
                        type="button"
                        onClick={showNextImage}
                        aria-label="Gambar selanjutnya"
                        className="absolute right-3 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20 sm:right-6"
                    >
                        <ChevronRight size={28} />
                    </button>

                    <div className="w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-2xl">
                        <img
                            src={selectedImage.image}
                            alt={selectedImage.title}
                            className="max-h-[70vh] w-full object-contain bg-slate-900"
                        />

                        <div className="p-6 sm:p-8">
                            <div className="flex flex-wrap items-center gap-3">
                                <span className="rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                                    {selectedImage.category}
                                </span>

                                <span className="inline-flex items-center gap-2 text-xs font-semibold text-slate-500">
                                    <CalendarDays size={15} />
                                    {selectedImage.date}
                                </span>
                            </div>

                            <h3 className="mt-4 text-2xl font-black text-slate-900">
                                {selectedImage.title}
                            </h3>

                            <p className="mt-3 leading-7 text-slate-600">
                                {selectedImage.description}
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </main>
    );
}