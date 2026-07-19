
import type { ReactNode } from "react";

import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
    FaTiktok,
    FaWhatsapp,
    FaShareNodes,
} from "react-icons/fa6";


interface SocialMediaItem {
    id: number;
    name: string;
    username: string;
    description: string;
    href: string;
    icon: ReactNode;
    className: string;
}

const socialMediaItems: SocialMediaItem[] = [
    {
        id: 1,
        name: "Facebook",
        username: "hadisun",
        description:
            "Ikuti informasi kegiatan yayasan, pendidikan, dan aktivitas santri.",
        href: "https://www.facebook.com/",
        icon: <FaFacebookF size={22} />,
        className:
            "bg-blue-50 text-blue-700 group-hover:bg-blue-700 group-hover:text-white",
    },
    {
        id: 2,
        name: "Instagram",
        username: "@hadisun12bps",
        description:
            "Lihat dokumentasi kegiatan, prestasi, dan informasi terbaru yayasan.",
        href: "https://www.instagram.com/",
        icon: <FaInstagram size={22} />,
        className:
            "bg-pink-50 text-pink-700 group-hover:bg-pink-700 group-hover:text-white",
    },
    {
        id: 3,
        name: "YouTube",
        username: "YPP Al Ikhlas NW",
        description:
            "Saksikan video kegiatan, profil yayasan, dan pembelajaran santri.",
        href: "https://www.youtube.com/",
        icon: <FaYoutube size={22} />,
        className:
            "bg-red-50 text-red-700 group-hover:bg-red-700 group-hover:text-white",
    },
    {
        id: 4,
        name: "TikTok",
        username: "@yppalikhlasnw",
        description:
            "Temukan video singkat kegiatan dan kreativitas peserta didik.",
        href: "https://www.tiktok.com/",
        icon: <FaTiktok size={22} />,
        className:
            "bg-slate-100 text-slate-800 group-hover:bg-slate-900 group-hover:text-white",
    },
    {
        id: 5,
        name: "WhatsApp",
        username: "Admin Yayasan",
        description:
            "Hubungi admin untuk memperoleh informasi secara lebih cepat.",
        href: "https://wa.me/6281918237197",
        icon: <FaWhatsapp size={22} />,
        className:
            "bg-green-50 text-green-700 group-hover:bg-green-700 group-hover:text-white",
    },
];

export default function ContactSocial() {
    return (
        <section
            id="media-sosial"
            className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-16 h-72 w-72 rounded-full bg-green-100/70 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Judul section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        <FaShareNodes size={17} />
                        Media Sosial
                    </span>

                    <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Terhubung Bersama
                        <span className="block text-green-700">
                            Yayasan Kami
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Ikuti media sosial resmi Yayasan Pondok Pesantren
                        Al Ikhlas NW Bagik Payung untuk memperoleh informasi,
                        dokumentasi kegiatan, dan pengumuman terbaru.
                    </p>
                </div>

                {/* Daftar media sosial */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {socialMediaItems.map((item) => (
                        <SocialMediaCard
                            key={item.id}
                            item={item}
                        />
                    ))}

                    {/* Kartu ajakan */}
                    <article className="relative overflow-hidden rounded-3xl bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white shadow-lg sm:col-span-2 lg:col-span-1">
                        <div
                            aria-hidden="true"
                            className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-white/10 blur-2xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-20 -left-16 h-52 w-52 rounded-full bg-emerald-300/15 blur-3xl"
                        />

                        <div className="relative flex h-full flex-col">
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                                <FaShareNodes size={24} />
                            </div>

                            <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-green-200">
                                Informasi resmi
                            </p>

                            <h3 className="mt-3 text-2xl font-black">
                                Jangan Lewatkan Informasi Terbaru
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-green-50">
                                Pastikan Anda mengikuti akun resmi yayasan dan
                                berhati-hati terhadap akun yang mengatasnamakan
                                Yayasan Al Ikhlas NW.
                            </p>

                            <a
                                href="#media-sosial"
                                className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-bold text-white"
                            >
                                Lihat semua media sosial
                                <FaShareNodes size={18} />
                            </a>
                        </div>
                    </article>
                </div>

                {/* Catatan akun resmi */}
                <div className="mt-8 rounded-3xl border border-green-200 bg-green-50 p-5 sm:p-6">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-700 text-white">
                            <FaShareNodes size={22} />
                        </div>

                        <div>
                            <h3 className="font-black text-slate-900">
                                Pastikan mengikuti akun resmi
                            </h3>

                            <p className="mt-1 text-sm leading-6 text-slate-600">
                                Periksa nama akun, foto profil, dan informasi
                                kontak sebelum mengirimkan data pribadi atau
                                melakukan komunikasi.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}

interface SocialMediaCardProps {
    item: SocialMediaItem;
}

function SocialMediaCard({
    item,
}: SocialMediaCardProps) {
    return (
        <a
            href={item.href}
            target="_blank"
            rel="noreferrer"
            aria-label={`Buka ${item.name} ${item.username}`}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-200"
        >
            <div className="flex items-start justify-between gap-4">
                <div
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl transition duration-300 ${item.className}`}
                >
                    {item.icon}
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-50 text-slate-500 transition duration-300 group-hover:bg-green-50 group-hover:text-green-700">
                    <FaShareNodes size={19} />
                </div>
            </div>

            <div className="mt-6">
                <p className="text-sm font-bold text-green-700">
                    {item.name}
                </p>

                <h3 className="mt-2 break-words text-xl font-black text-slate-900">
                    {item.username}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-bold text-green-700">
                <span>Kunjungi akun</span>

                <FaShareNodes
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
            </div>
        </a>
    );
}
