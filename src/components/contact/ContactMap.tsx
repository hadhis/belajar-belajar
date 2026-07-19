
import {
    Clock3,
    MapPin,
    Navigation,
    Phone,
} from "lucide-react";

const mapEmbedUrl =
    "https://www.google.com/maps?q=Bagik%20Payung%20Lombok%20Tengah&output=embed";

const googleMapsUrl =
    "https://www.google.com/maps/search/?api=1&query=Bagik+Payung+Lombok+Tengah";

export default function ContactMap() {
    return (
        <section
            id="lokasi"
            className="relative overflow-hidden bg-slate-50 py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar belakang */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-green-200/40 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Judul section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        <MapPin size={17} />
                        Lokasi Yayasan
                    </span>

                    <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Temukan Lokasi
                        <span className="block text-green-700">
                            Yayasan Kami
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Gunakan peta berikut untuk menemukan lokasi Yayasan
                        Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik
                        Payung dengan lebih mudah.
                    </p>
                </div>

                {/* Konten utama */}
                <div className="mt-12 grid overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-xl shadow-slate-200/60 lg:grid-cols-[0.75fr_1.25fr]">
                    {/* Informasi lokasi */}
                    <div className="relative overflow-hidden bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white sm:p-10 lg:p-12">
                        <div
                            aria-hidden="true"
                            className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-emerald-300/15 blur-3xl"
                        />

                        <div className="relative">
                            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                                <MapPin size={30} />
                            </div>

                            <h3 className="mt-7 text-3xl font-black">
                                Alamat Yayasan
                            </h3>

                            <p className="mt-4 text-base leading-7 text-green-50">
                                Yayasan Pondok Pesantren Al Ikhlas Nahdlatul
                                Wathan Bagik Payung
                            </p>

                            <div className="mt-8 space-y-6">
                                <LocationItem
                                    icon={<MapPin size={21} />}
                                    title="Alamat lengkap"
                                    description="Bagik Payung, Kecamatan Suralaga, Kabupaten Lombok Timur, Nusa Tenggara Barat."
                                />

                                <LocationItem
                                    icon={<Phone size={21} />}
                                    title="Nomor telepon"
                                    description="(0370) 1234567"
                                />

                                <LocationItem
                                    icon={<Clock3 size={21} />}
                                    title="Jam kunjungan"
                                    description="Senin–Sabtu, pukul 08.00–16.00 WITA"
                                />
                            </div>

                            <a
                                href={googleMapsUrl}
                                target="_blank"
                                rel="noreferrer"
                                className="mt-10 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-white px-6 py-4 font-bold text-green-800 shadow-lg transition hover:-translate-y-0.5 hover:bg-green-50 focus:outline-none focus:ring-4 focus:ring-white/30 sm:w-auto"
                            >
                                <Navigation size={20} />
                                Buka di Google Maps
                            </a>
                        </div>
                    </div>

                    {/* Peta */}
                    <div className="relative min-h-[420px] bg-slate-200 lg:min-h-[580px]">
                        <iframe
                            src={mapEmbedUrl}
                            title="Lokasi Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                            className="absolute inset-0 h-full w-full border-0"
                        />

                        {/* Label lokasi */}
                        <div className="pointer-events-none absolute bottom-5 left-5 right-5">
                            <div className="max-w-md rounded-2xl border border-white/70 bg-white/90 p-4 shadow-xl backdrop-blur-md sm:p-5">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                        <MapPin size={23} />
                                    </div>

                                    <div>
                                        <p className="text-sm font-bold text-green-700">
                                            Titik Lokasi
                                        </p>

                                        <h4 className="mt-1 font-black text-slate-900">
                                            YPP Al Ikhlas NW Bagik Payung
                                        </h4>

                                        <p className="mt-1 text-sm leading-6 text-slate-600">
                                            Pastikan lokasi pada peta sudah
                                            sesuai sebelum digunakan secara
                                            resmi.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Informasi tambahan */}
                <div className="mt-8 grid gap-5 md:grid-cols-3">
                    <MapInfoCard
                        number="01"
                        title="Gunakan navigasi"
                        description="Tekan tombol Google Maps untuk memperoleh petunjuk arah dari lokasi Anda."
                    />

                    <MapInfoCard
                        number="02"
                        title="Hubungi petugas"
                        description="Hubungi petugas yayasan apabila Anda mengalami kesulitan menemukan lokasi."
                    />

                    <MapInfoCard
                        number="03"
                        title="Konfirmasi kunjungan"
                        description="Lakukan konfirmasi sebelum berkunjung, terutama pada hari libur atau kegiatan khusus."
                    />
                </div>
            </div>
        </section>
    );
}

interface LocationItemProps {
    icon: React.ReactNode;
    title: string;
    description: string;
}

function LocationItem({
    icon,
    title,
    description,
}: LocationItemProps) {
    return (
        <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                {icon}
            </div>

            <div>
                <p className="text-sm font-semibold text-green-200">
                    {title}
                </p>

                <p className="mt-1 text-sm leading-6 text-white">
                    {description}
                </p>
            </div>
        </div>
    );
}

interface MapInfoCardProps {
    number: string;
    title: string;
    description: string;
}

function MapInfoCard({
    number,
    title,
    description,
}: MapInfoCardProps) {
    return (
        <article className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-green-200 hover:shadow-lg">
            <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-700">
                    <Navigation size={21} />
                </div>

                <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                    {number}
                </span>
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
