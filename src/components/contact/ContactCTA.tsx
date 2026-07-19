
import {
    ArrowRight,
    Mail,
    MapPin,
    MessageCircle,
    Phone,
} from "lucide-react";

export default function ContactCTA() {
    return (
        <section className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24">
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-10 h-72 w-72 rounded-full bg-green-100/70 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-green-950 via-green-800 to-emerald-700 px-6 py-10 text-white shadow-2xl shadow-green-900/20 sm:px-10 sm:py-14 lg:px-14 lg:py-16">
                    {/* Ornamen */}
                    <div
                        aria-hidden="true"
                        className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute -bottom-36 -left-24 h-96 w-96 rounded-full bg-emerald-300/15 blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute right-8 top-8 hidden h-32 w-32 rounded-full border border-white/10 lg:block"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute right-16 top-16 hidden h-20 w-20 rounded-full border border-white/10 lg:block"
                    />

                    <div className="relative grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
                        {/* Konten kiri */}
                        <div>
                            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-sm">
                                <MessageCircle size={17} />
                                Hubungi Kami
                            </span>

                            <h2 className="mt-6 max-w-3xl text-3xl font-black leading-tight sm:text-4xl lg:text-5xl">
                                Masih Memiliki Pertanyaan?
                                <span className="block text-green-200">
                                    Kami Siap Membantu Anda
                                </span>
                            </h2>

                            <p className="mt-5 max-w-2xl text-base leading-7 text-green-50 sm:text-lg">
                                Hubungi Yayasan Pondok Pesantren Al Ikhlas NW
                                Bagik Payung untuk mendapatkan informasi
                                mengenai yayasan, unit pendidikan, kegiatan,
                                kerja sama, maupun penerimaan peserta didik baru.
                            </p>

                            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
                                <a
                                    href="https://wa.me/6281234567890"
                                    target="_blank"
                                    rel="noreferrer"
                                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                                >
                                    <MessageCircle size={20} />
                                    Hubungi melalui WhatsApp
                                </a>

                                <a
                                    href="#lokasi"
                                    className="inline-flex min-h-13 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-6 py-4 font-bold text-white backdrop-blur-sm transition hover:-translate-y-0.5 hover:bg-white/20 focus:outline-none focus:ring-4 focus:ring-white/20"
                                >
                                    <MapPin size={20} />
                                    Lihat Lokasi
                                </a>
                            </div>
                        </div>

                        {/* Kartu kanan */}
                        <div className="rounded-[1.75rem] border border-white/15 bg-white/10 p-5 backdrop-blur-md sm:p-6">
                            <p className="text-sm font-bold uppercase tracking-[0.18em] text-green-200">
                                Kontak Cepat
                            </p>

                            <h3 className="mt-3 text-2xl font-black text-white">
                                Pilih Cara Menghubungi Kami
                            </h3>

                            <div className="mt-6 space-y-3">
                                <QuickContactItem
                                    icon={<Phone size={20} />}
                                    title="Telepon"
                                    value="(0370) 1234567"
                                    href="tel:+623701234567"
                                />

                                <QuickContactItem
                                    icon={<Mail size={20} />}
                                    title="Email"
                                    value="info@alikhlasnw.sch.id"
                                    href="mailto:info@alikhlasnw.sch.id"
                                />

                                <QuickContactItem
                                    icon={<MessageCircle size={20} />}
                                    title="WhatsApp"
                                    value="0812-3456-7890"
                                    href="https://wa.me/6281234567890"
                                    external
                                />

                                <QuickContactItem
                                    icon={<MapPin size={20} />}
                                    title="Alamat"
                                    value="Bagik Payung, Lombok Timur"
                                    href="#lokasi"
                                />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Informasi tambahan */}
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <ContactBenefit
                        number="01"
                        title="Respon lebih cepat"
                        description="Gunakan WhatsApp untuk memperoleh jawaban dari admin dengan lebih cepat."
                    />

                    <ContactBenefit
                        number="02"
                        title="Informasi resmi"
                        description="Semua informasi disampaikan melalui kanal resmi yayasan."
                    />

                    <ContactBenefit
                        number="03"
                        title="Pelayanan ramah"
                        description="Petugas siap membantu sesuai jam pelayanan yang tersedia."
                    />
                </div>
            </div>
        </section>
    );
}

interface QuickContactItemProps {
    icon: React.ReactNode;
    title: string;
    value: string;
    href: string;
    external?: boolean;
}

function QuickContactItem({
    icon,
    title,
    value,
    href,
    external = false,
}: QuickContactItemProps) {
    return (
        <a
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noreferrer" : undefined}
            className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/10 p-4 transition hover:border-white/20 hover:bg-white/15"
        >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                {icon}
            </div>

            <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-green-200">
                    {title}
                </p>

                <p className="mt-1 break-words text-sm font-bold text-white">
                    {value}
                </p>
            </div>

            <ArrowRight
                size={18}
                className="shrink-0 text-green-200 transition-transform duration-300 group-hover:translate-x-1"
            />
        </a>
    );
}

interface ContactBenefitProps {
    number: string;
    title: string;
    description: string;
}

function ContactBenefit({
    number,
    title,
    description,
}: ContactBenefitProps) {
    return (
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg">
            <div className="flex items-center justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-green-50 text-sm font-black text-green-700">
                    {number}
                </span>

                <ArrowRight
                    size={20}
                    className="text-slate-300"
                />
            </div>

            <h3 className="mt-5 text-lg font-black text-slate-900">
                {title}
            </h3>

            <p className="mt-3 text-sm leading-6 text-slate-600">
                {description}
            </p>
        </article>
    );
}