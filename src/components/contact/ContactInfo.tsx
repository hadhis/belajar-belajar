
import type { ReactNode } from "react";

import {
    Clock3,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from "lucide-react";

interface ContactItem {
    id: number;
    title: string;
    value: string;
    description: string;
    icon: ReactNode;
    href?: string;
}

const contactItems: ContactItem[] = [
    {
        id: 1,
        title: "Alamat Yayasan",
        value: "Bagik Payung, Lombok Tengah",
        description:
            "Kunjungi kantor Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung.",
        icon: <MapPin size={24} />,
        href: "#lokasi",
    },
    {
        id: 2,
        title: "Nomor Telepon",
        value: "(0370) 1234567",
        description:
            "Hubungi petugas pelayanan kami pada jam kerja yayasan.",
        icon: <Phone size={24} />,
        href: "tel:+623701234567",
    },
    {
        id: 3,
        title: "Alamat Email",
        value: "info@alikhlasnw.sch.id",
        description:
            "Kirim pertanyaan, kritik, saran, atau permohonan informasi.",
        icon: <Mail size={24} />,
        href: "mailto:info@alikhlasnw.sch.id",
    },
    {
        id: 4,
        title: "WhatsApp",
        value: "0812-3456-7890",
        description:
            "Hubungi admin dengan cepat melalui layanan WhatsApp.",
        icon: <MessageCircle size={24} />,
        href: "https://wa.me/6281234567890",
    },
];

export default function ContactInfo() {
    return (
        <section
            id="informasi-kontak"
            className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar belakang */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-emerald-200/40 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-green-200/40 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Judul section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        Informasi Kontak
                    </span>

                    <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Mudah Terhubung dengan
                        <span className="block text-green-700">
                            Yayasan Kami
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Pilih layanan kontak yang paling sesuai untuk memperoleh
                        informasi mengenai yayasan, unit pendidikan, kegiatan,
                        maupun penerimaan peserta didik baru.
                    </p>
                </div>

                {/* Daftar informasi kontak */}
                <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {contactItems.map((item) => (
                        <ContactInfoCard
                            key={item.id}
                            item={item}
                        />
                    ))}
                </div>

                {/* Jam pelayanan */}
                <div className="mt-8 overflow-hidden rounded-3xl border border-green-100 bg-white shadow-sm">
                    <div className="grid lg:grid-cols-[0.75fr_1.25fr]">
                        <div className="relative overflow-hidden bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white sm:p-9">
                            <div
                                aria-hidden="true"
                                className="absolute -right-20 -top-20 h-56 w-56 rounded-full bg-white/10 blur-2xl"
                            />

                            <div className="relative">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                                    <Clock3 size={27} />
                                </div>

                                <h3 className="mt-6 text-2xl font-bold">
                                    Jam Pelayanan
                                </h3>

                                <p className="mt-3 max-w-md text-sm leading-6 text-green-50 sm:text-base">
                                    Silakan menghubungi atau mengunjungi kantor
                                    yayasan sesuai jadwal pelayanan berikut.
                                </p>
                            </div>
                        </div>

                        <div className="grid gap-4 p-6 sm:grid-cols-2 sm:p-8 lg:grid-cols-3">
                            <ServiceHour
                                day="Senin–Kamis"
                                time="08.00–16.00 WITA"
                                status="Buka"
                            />

                            <ServiceHour
                                day="Jumat"
                                time="08.00–11.30 WITA"
                                status="Buka"
                            />

                            <ServiceHour
                                day="Sabtu"
                                time="08.00–13.00 WITA"
                                status="Buka"
                            />

                            <ServiceHour
                                day="Minggu"
                                time="Tutup"
                                status="Libur"
                                isClosed
                            />

                            <ServiceHour
                                day="Hari Besar"
                                time="Menyesuaikan"
                                status="Informasi khusus"
                            />

                            <ServiceHour
                                day="WhatsApp"
                                time="08.00–20.00 WITA"
                                status="Daring"
                            />
                        </div>
                    </div>
                </div>

                {/* Catatan pelayanan */}
                <div className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 px-5 py-4">
                    <p className="text-sm leading-6 text-amber-900">
                        <strong>Catatan:</strong> Jadwal pelayanan dapat berubah
                        pada hari libur nasional, kegiatan yayasan, atau agenda
                        khusus. Hubungi admin terlebih dahulu sebelum berkunjung.
                    </p>
                </div>
            </div>
        </section>
    );
}

interface ContactInfoCardProps {
    item: ContactItem;
}

function ContactInfoCard({ item }: ContactInfoCardProps) {
    const content = (
        <>
            <div className="flex items-start justify-between gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-50 text-green-700 transition duration-300 group-hover:bg-green-700 group-hover:text-white">
                    {item.icon}
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500">
                    0{item.id}
                </span>
            </div>

            <div className="mt-6">
                <p className="text-sm font-semibold text-green-700">
                    {item.title}
                </p>

                <h3 className="mt-2 break-words text-lg font-bold text-slate-900">
                    {item.value}
                </h3>

                <p className="mt-3 text-sm leading-6 text-slate-600">
                    {item.description}
                </p>
            </div>

            <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-green-700">
                <span>Lihat informasi</span>
                <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                >
                    →
                </span>
            </div>
        </>
    );

    if (!item.href) {
        return (
            <article className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl">
                {content}
            </article>
        );
    }

    const isExternal = item.href.startsWith("http");

    return (
        <a
            href={item.href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noreferrer" : undefined}
            className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-green-200"
        >
            {content}
        </a>
    );
}

interface ServiceHourProps {
    day: string;
    time: string;
    status: string;
    isClosed?: boolean;
}

function ServiceHour({
    day,
    time,
    status,
    isClosed = false,
}: ServiceHourProps) {
    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 transition hover:border-green-200 hover:bg-green-50">
            <div className="flex items-start justify-between gap-3">
                <p className="font-bold text-slate-900">{day}</p>

                <span
                    className={`rounded - full px - 2.5 py - 1 text - [11px] font - bold ${isClosed
                            ? "bg-red-100 text-red-700"
                            : "bg-green-100 text-green-700"
                        } `}
                >
                    {status}
                </span>
            </div>

            <p className="mt-3 text-sm text-slate-600">{time}</p>
        </div>
    );
}
