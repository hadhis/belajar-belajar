import {
    MapPin,
    Phone,
    Mail,
    Clock,
    MessageCircle,
    Navigation,
    ChevronRight,
} from "lucide-react";

import heroImage from "../../assets/images/contact/quran.jpg";

export default function ContactHero() {
    return (
        <section className="relative overflow-hidden">

            {/* Background */}
            <div className="relative h-[620px]">

                <img
                    src={heroImage}
                    alt="Hubungi Kami"
                    className="absolute inset-0 h-full w-full object-cover"
                />

                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-green-950/90 via-green-900/80 to-green-800/60" />

                {/* Blur */}
                <div className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-green-400/20 blur-3xl" />
                <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-emerald-300/20 blur-3xl" />

                <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6">

                    <div className="grid w-full gap-14 lg:grid-cols-2">

                        {/* LEFT */}
                        <div className="text-white">

                            {/* Breadcrumb */}

                            <div className="mb-8 flex items-center gap-2 text-sm text-green-100">

                                <span>Beranda</span>

                                <ChevronRight size={16} />

                                <span>Kontak</span>

                            </div>

                            <span className="rounded-full border border-green-300/40 bg-white/10 px-4 py-2 text-sm backdrop-blur-md">

                                Hubungi Kami

                            </span>

                            <h1 className="mt-6 text-5xl font-black leading-tight lg:text-6xl">

                                Mari Terhubung
                                <br />

                                Bersama Kami

                            </h1>

                            <p className="mt-6 max-w-xl text-lg leading-8 text-green-50">

                                Kami siap membantu menjawab pertanyaan,
                                menerima saran, serta memberikan informasi
                                mengenai Yayasan Pondok Pesantren
                                Al Ikhlas Nahdlatul Wathan Bagik Payung.

                            </p>

                            {/* BUTTON */}

                            <div className="mt-10 flex flex-wrap gap-4">

                                <a
                                    href="#form-kontak"
                                    className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-4 font-semibold text-green-700 shadow-xl transition hover:scale-105"
                                >
                                    <MessageCircle size={20} />
                                    Kirim Pesan
                                </a>

                                <a
                                    href="#lokasi"
                                    className="inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/10 px-6 py-4 font-semibold backdrop-blur-md transition hover:bg-white/20"
                                >
                                    <Navigation size={20} />
                                    Lihat Lokasi
                                </a>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div className="flex items-center justify-center">

                            <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl">

                                <h3 className="mb-8 text-2xl font-bold text-white">

                                    Informasi Kontak

                                </h3>

                                <div className="space-y-6">

                                    <InfoItem
                                        icon={<MapPin size={22} />}
                                        title="Alamat"
                                        value="Jl. Pendidikan No. 01 Bagik Payung, Lombok Tengah"
                                    />

                                    <InfoItem
                                        icon={<Phone size={22} />}
                                        title="Telepon"
                                        value="(0370) 1234567"
                                    />

                                    <InfoItem
                                        icon={<Mail size={22} />}
                                        title="Email"
                                        value="info@alikhlasnw.sch.id"
                                    />

                                    <InfoItem
                                        icon={<Clock size={22} />}
                                        title="Jam Pelayanan"
                                        value="Senin - Sabtu | 08.00 - 16.00 WITA"
                                    />

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}

interface InfoItemProps {
    icon: React.ReactNode;
    title: string;
    value: string;
}

function InfoItem({
    icon,
    title,
    value,
}: InfoItemProps) {
    return (

        <div className="flex gap-4">

            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/20 text-white">

                {icon}

            </div>

            <div>

                <p className="text-sm text-green-200">

                    {title}

                </p>

                <h4 className="mt-1 font-semibold text-white">

                    {value}

                </h4>

            </div>

        </div>

    );
}