import {
    ArrowRight,
    Camera,
    Image,
    Images,
} from "lucide-react";
import { Link } from "react-router-dom";

interface GalleryItem {
    id: number;
    title: string;
    category: string;
    image: string;
    href: string;
    featured?: boolean;
}

const galleryItems: GalleryItem[] = [
    {
        id: 1,
        title: "Kegiatan Belajar Santri",
        category: "Pendidikan",
        image: "/images/galeri/galeri-1.jpg",
        href: "/galeri/kegiatan-belajar-santri",
        featured: true,
    },
    {
        id: 2,
        title: "Pengajian dan Pembinaan",
        category: "Keagamaan",
        image: "/images/galeri/galeri-2.jpg",
        href: "/galeri/pengajian-dan-pembinaan",
    },
    {
        id: 3,
        title: "Prestasi Siswa dan Santri",
        category: "Prestasi",
        image: "/images/galeri/galeri-3.jpg",
        href: "/galeri/prestasi-siswa-santri",
    },
    {
        id: 4,
        title: "Kegiatan Ekstrakurikuler",
        category: "Kesiswaan",
        image: "/images/galeri/galeri-4.jpg",
        href: "/galeri/kegiatan-ekstrakurikuler",
    },
    {
        id: 5,
        title: "Kebersamaan Keluarga Besar Yayasan",
        category: "Yayasan",
        image: "/images/galeri/galeri-5.jpg",
        href: "/galeri/kebersamaan-yayasan",
    },
];

export default function GalleryPreviewSection() {
    const [featuredGallery, ...otherGallery] = galleryItems;

    return (
        <section className="relative overflow-hidden bg-white py-20 sm:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-100/60 blur-3xl" />
                <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-100/50 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            <Images size={17} />
                            Galeri Kegiatan
                        </span>

                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Momen dan Kegiatan
                            <span className="block text-emerald-700">
                                Yayasan Al Ikhlas NW
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                            Dokumentasi kegiatan pendidikan, keagamaan,
                            prestasi, sosial, dan kebersamaan seluruh keluarga
                            besar Yayasan Pondok Pesantren Al Ikhlas NW Bagik
                            Payung.
                        </p>
                    </div>

                    <Link
                        to="/galeri"
                        className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                    >
                        Lihat Semua Galeri

                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Galeri */}
                <div className="mt-12 grid gap-5 lg:grid-cols-12">
                    {/* Gambar utama */}
                    <Link
                        to={featuredGallery.href}
                        className="group relative min-h-[420px] overflow-hidden rounded-[32px] lg:col-span-7 lg:min-h-[560px]"
                    >
                        <img
                            src={featuredGallery.image}
                            alt={featuredGallery.title}
                            className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

                        <div className="absolute left-5 top-5 flex items-center gap-2 rounded-full bg-white/95 px-4 py-2 text-xs font-bold text-emerald-700 shadow-lg">
                            <Camera size={15} />
                            {featuredGallery.category}
                        </div>

                        <div className="absolute inset-x-0 bottom-0 p-6 text-white sm:p-8">
                            <p className="text-xs font-bold uppercase tracking-[0.2em] text-lime-300">
                                Galeri Utama
                            </p>

                            <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
                                {featuredGallery.title}
                            </h3>

                            <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white">
                                Lihat dokumentasi

                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </div>
                        </div>
                    </Link>

                    {/* Gambar kecil */}
                    <div className="grid gap-5 sm:grid-cols-2 lg:col-span-5">
                        {otherGallery.map((item) => (
                            <Link
                                key={item.id}
                                to={item.href}
                                className="group relative min-h-[260px] overflow-hidden rounded-[28px]"
                            >
                                <img
                                    src={item.image}
                                    alt={item.title}
                                    className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110"
                                />

                                <div className="absolute inset-0 bg-linear-to-t from-slate-950/85 via-slate-950/10 to-transparent" />

                                <span className="absolute left-4 top-4 rounded-full bg-white/95 px-3 py-1.5 text-xs font-bold text-emerald-700 shadow">
                                    {item.category}
                                </span>

                                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                                    <h3 className="text-lg font-bold leading-7">
                                        {item.title}
                                    </h3>

                                    <div className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-white/85">
                                        <Image size={15} />
                                        Lihat galeri
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Statistik galeri */}
                <div className="mt-10 grid gap-4 rounded-[28px] border border-slate-200 bg-slate-50 p-5 sm:grid-cols-3 sm:p-7">
                    <div className="rounded-2xl bg-white px-5 py-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-emerald-700">
                            250+
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Foto Kegiatan
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white px-5 py-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-emerald-700">
                            40+
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Album Galeri
                        </p>
                    </div>

                    <div className="rounded-2xl bg-white px-5 py-4 text-center shadow-sm">
                        <p className="text-2xl font-bold text-emerald-700">
                            6
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                            Unit Pendidikan
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}