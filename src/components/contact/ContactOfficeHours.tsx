
import {
    CalendarDays,
    CheckCircle2,
    Clock3,
    Info,
    MessageCircle,
    Moon,
} from "lucide-react";

interface OfficeHour {
    id: number;
    day: string;
    time: string;
    status: "Buka" | "Tutup" | "Menyesuaikan";
    description: string;
}

const officeHours: OfficeHour[] = [
    {
        id: 1,
        day: "Senin",
        time: "08.00–16.00 WITA",
        status: "Buka",
        description: "Pelayanan administrasi dan informasi umum.",
    },
    {
        id: 2,
        day: "Selasa",
        time: "08.00–16.00 WITA",
        status: "Buka",
        description: "Pelayanan administrasi dan informasi umum.",
    },
    {
        id: 3,
        day: "Rabu",
        time: "08.00–16.00 WITA",
        status: "Buka",
        description: "Pelayanan administrasi dan informasi umum.",
    },
    {
        id: 4,
        day: "Kamis",
        time: "08.00–16.00 WITA",
        status: "Buka",
        description: "Pelayanan administrasi dan informasi umum.",
    },
    {
        id: 5,
        day: "Jumat",
        time: "08.00–11.30 WITA",
        status: "Buka",
        description: "Pelayanan berakhir sebelum salat Jumat.",
    },
    {
        id: 6,
        day: "Sabtu",
        time: "08.00–13.00 WITA",
        status: "Buka",
        description: "Pelayanan terbatas dan informasi umum.",
    },
    {
        id: 7,
        day: "Minggu",
        time: "Tutup",
        status: "Tutup",
        description: "Tidak ada pelayanan kantor.",
    },
];

export default function ContactOfficeHours() {
    return (
        <section
            id="jam-pelayanan"
            className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-green-200/40 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Judul section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        <Clock3 size={17} />
                        Jam Pelayanan
                    </span>

                    <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Jadwal Pelayanan
                        <span className="block text-green-700">
                            Kantor Yayasan
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Silakan menghubungi atau mengunjungi kantor Yayasan
                        Pondok Pesantren Al Ikhlas NW Bagik Payung sesuai
                        jadwal pelayanan berikut.
                    </p>
                </div>

                {/* Konten utama */}
                <div className="mt-12 grid gap-7 lg:grid-cols-[0.75fr_1.25fr]">
                    {/* Informasi utama */}
                    <div className="relative overflow-hidden rounded-[2rem] bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white shadow-xl sm:p-10">
                        <div
                            aria-hidden="true"
                            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl"
                        />

                        <div className="relative flex h-full flex-col">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                                <CalendarDays size={30} />
                            </div>

                            <p className="mt-7 text-sm font-bold uppercase tracking-[0.18em] text-green-200">
                                Pelayanan Kantor
                            </p>

                            <h3 className="mt-3 text-3xl font-black leading-tight">
                                Kami Siap Melayani
                                <span className="block text-green-200">
                                    Kebutuhan Informasi Anda
                                </span>
                            </h3>

                            <p className="mt-5 text-base leading-7 text-green-50">
                                Pelayanan meliputi informasi yayasan, unit
                                pendidikan, administrasi, kerja sama, dan
                                penerimaan peserta didik baru.
                            </p>

                            <div className="mt-8 space-y-5">
                                <OfficeFeature
                                    icon={<CheckCircle2 size={21} />}
                                    title="Pelayanan langsung"
                                    description="Datang ke kantor yayasan sesuai jadwal yang tersedia."
                                />

                                <OfficeFeature
                                    icon={<MessageCircle size={21} />}
                                    title="Pelayanan WhatsApp"
                                    description="Admin WhatsApp dapat dihubungi setiap hari pukul 08.00–20.00 WITA."
                                />

                                <OfficeFeature
                                    icon={<Info size={21} />}
                                    title="Konfirmasi kunjungan"
                                    description="Hubungi petugas sebelum datang pada hari libur atau kegiatan khusus."
                                />
                            </div>

                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50 focus:outline-none focus:ring-4 focus:ring-white/30"
                            >
                                <MessageCircle size={20} />
                                Hubungi Admin WhatsApp
                            </a>
                        </div>
                    </div>

                    {/* Daftar jadwal */}
                    <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/50 sm:p-7 lg:p-8">
                        <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-bold text-green-700">
                                    Jadwal Mingguan
                                </p>

                                <h3 className="mt-2 text-2xl font-black text-slate-900">
                                    Waktu Operasional
                                </h3>
                            </div>

                            <div className="flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                                <Clock3 size={17} />
                                Waktu Indonesia Tengah
                            </div>
                        </div>

                        <div className="mt-6 space-y-3">
                            {officeHours.map((item) => (
                                <OfficeHourItem
                                    key={item.id}
                                    item={item}
                                />
                            ))}
                        </div>
                    </div>
                </div>

                {/* Informasi tambahan */}
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <InformationCard
                        icon={<CalendarDays size={23} />}
                        title="Hari libur nasional"
                        description="Kantor tidak melayani pada hari libur nasional kecuali terdapat pengumuman khusus."
                    />

                    <InformationCard
                        icon={<Moon size={23} />}
                        title="Bulan Ramadan"
                        description="Jam pelayanan dapat berubah selama bulan Ramadan dan akan diumumkan secara resmi."
                    />

                    <InformationCard
                        icon={<MessageCircle size={23} />}
                        title="Layanan daring"
                        description="Pertanyaan dapat dikirim melalui WhatsApp atau formulir kontak di luar jam kantor."
                    />
                </div>

                {/* Catatan */}
                <div className="mt-7 flex items-start gap-4 rounded-3xl border border-amber-200 bg-amber-50 p-5 sm:p-6">
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-amber-100 text-amber-700">
                        <Info size={21} />
                    </div>

                    <div>
                        <h3 className="font-black text-amber-900">
                            Perhatian
                        </h3>

                        <p className="mt-1 text-sm leading-6 text-amber-800">
                            Jadwal pelayanan dapat berubah karena kegiatan
                            yayasan, rapat, hari besar, atau keadaan tertentu.
                            Sebaiknya lakukan konfirmasi terlebih dahulu
                            sebelum berkunjung.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

interface OfficeHourItemProps {
    item: OfficeHour;
}

function OfficeHourItem({
    item,
}: OfficeHourItemProps) {
    const isClosed = item.status === "Tutup";
    const isAdjusted = item.status === "Menyesuaikan";

    const statusClass = isClosed
        ? "bg-red-100 text-red-700"
        : isAdjusted
            ? "bg-amber-100 text-amber-700"
            : "bg-green-100 text-green-700";

    return (
        <article
            className={`grid gap-4 rounded-2xl border p-4 transition sm:grid-cols-[0.65fr_0.75fr_1.3fr_auto] sm:items-center ${isClosed
                ? "border-red-100 bg-red-50/40"
                : "border-slate-200 bg-slate-50 hover:border-green-200 hover:bg-green-50/50"
                }`}
        >
            <div>
                <p className="font-black text-slate-900">
                    {item.day}
                </p>
            </div>

            <div className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                <Clock3
                    size={16}
                    className={
                        isClosed
                            ? "text-red-500"
                            : "text-green-700"
                    }
                />

                {item.time}
            </div>

            <p className="text-sm leading-6 text-slate-600">
                {item.description}
            </p>

            <span
                className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold ${statusClass}`}
            >
                {item.status}
            </span>
        </article>
    );
}

interface OfficeFeatureProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function OfficeFeature({
    icon,
    title,
    description,
}: OfficeFeatureProps) {
    return (
        <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                {icon}
            </div>

            <div>
                <h4 className="font-bold text-white">
                    {title}
                </h4>

                <p className="mt-1 text-sm leading-6 text-green-100">
                    {description}
                </p>
            </div>
        </div>
    );
}

interface InformationCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function InformationCard({
    icon,
    title,
    description,
}: InformationCardProps) {
    return (
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                {icon}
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
