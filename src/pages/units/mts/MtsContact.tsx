// src/pages/unit/ra/RAContact.tsx

import {
    useState,
    type FormEvent,
} from "react";
import {
    ArrowLeft,
    ArrowRight,
    CalendarDays,
    CheckCircle2,
    ChevronDown,
    Clock3,
    HelpCircle,
    Mail,
    MapPin,
    MessageCircle,
    Navigation,
    Phone,
    School,
    Send,
    ShieldCheck,
    Smartphone,
    Sparkles,
    UserRound,
} from "lucide-react";
import {
    FaFacebookF,
    FaInstagram,
    FaYoutube,
} from "react-icons/fa";
import { Link } from "react-router-dom";

interface ContactInfo {
    id: number;
    title: string;
    value: string;
    description: string;
    href?: string;
    icon: typeof Phone;
}

interface ServiceHour {
    id: number;
    day: string;
    time: string;
    status: "Buka" | "Tutup";
}

interface FAQItem {
    id: number;
    question: string;
    answer: string;
}

interface ContactFormData {
    name: string;
    email: string;
    phone: string;
    subject: string;
    message: string;
}

const contactStats = [
    {
        id: 1,
        value: "Senin–Sabtu",
        label: "Hari Pelayanan",
        icon: CalendarDays,
    },
    {
        id: 2,
        value: "07.30–13.00",
        label: "Jam Pelayanan",
        icon: Clock3,
    },
    {
        id: 3,
        value: "WhatsApp",
        label: "Respons Cepat",
        icon: Smartphone,
    },
    {
        id: 4,
        value: "Terbuka",
        label: "Informasi PPDB",
        icon: School,
    },
];

const contactInformation: ContactInfo[] = [
    {
        id: 1,
        title: "Alamat Sekolah",
        value: "Bagik Payung, Kecamatan Suralaga, Lombok Timur",
        description:
            "Kunjungi sekolah untuk memperoleh informasi secara langsung.",
        href: "https://maps.google.com",
        icon: MapPin,
    },
    {
        id: 2,
        title: "Nomor Telepon",
        value: "08xx-xxxx-xxxx",
        description:
            "Hubungi bagian administrasi pada jam pelayanan sekolah.",
        href: "tel:+6280000000000",
        icon: Phone,
    },
    {
        id: 3,
        title: "WhatsApp",
        value: "08xx-xxxx-xxxx",
        description:
            "Kirim pesan untuk informasi PPDB, kegiatan, dan administrasi.",
        href: "https://wa.me/6280000000000",
        icon: MessageCircle,
    },
    {
        id: 4,
        title: "Email",
        value: "info@mtsnwbagikpayung.sch.id",
        description:
            "Gunakan email untuk pertanyaan resmi dan pengiriman dokumen.",
        href: "mailto:info@mtsnwbagikpayung.sch.id",
        icon: Mail,
    },
];

const serviceHours: ServiceHour[] = [
    {
        id: 1,
        day: "Senin",
        time: "07.30 – 13.00 WITA",
        status: "Buka",
    },
    {
        id: 2,
        day: "Selasa",
        time: "07.30 – 13.00 WITA",
        status: "Buka",
    },
    {
        id: 3,
        day: "Rabu",
        time: "07.30 – 13.00 WITA",
        status: "Buka",
    },
    {
        id: 4,
        day: "Kamis",
        time: "07.30 – 13.00 WITA",
        status: "Buka",
    },
    {
        id: 5,
        day: "Jumat",
        time: "07.30 – 11.30 WITA",
        status: "Buka",
    },
    {
        id: 6,
        day: "Sabtu",
        time: "08.00 – 12.00 WITA",
        status: "Buka",
    },
    {
        id: 7,
        day: "Minggu",
        time: "Tutup",
        status: "Tutup",
    },
];

const faqItems: FAQItem[] = [
    {
        id: 1,
        question: "Bagaimana cara mendapatkan informasi PPDB?",
        answer:
            "Informasi PPDB dapat diperoleh melalui halaman PPDB, WhatsApp sekolah, telepon, atau dengan datang langsung ke RA NW Bagik Payung.",
    },
    {
        id: 2,
        question: "Apakah orang tua dapat berkunjung ke sekolah?",
        answer:
            "Ya. Orang tua dapat berkunjung pada jam pelayanan. Sebaiknya lakukan konfirmasi terlebih dahulu agar petugas dapat memberikan pelayanan dengan baik.",
    },
    {
        id: 3,
        question: "Apakah formulir kontak langsung tersimpan?",
        answer:
            "Belum. Formulir pada halaman ini masih berupa simulasi frontend dan perlu dihubungkan ke backend atau layanan formulir.",
    },
    {
        id: 4,
        question: "Apakah tersedia konsultasi dengan guru?",
        answer:
            "Konsultasi dengan guru dapat dilakukan melalui jadwal yang disepakati agar tidak mengganggu kegiatan pembelajaran.",
    },
];

const initialFormData: ContactFormData = {
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
};

export default function MTSContact() {
    const [formData, setFormData] =
        useState<ContactFormData>(initialFormData);

    const [isSubmitted, setIsSubmitted] = useState(false);

    const [openFAQ, setOpenFAQ] =
        useState<number | null>(1);

    const updateField = (
        field: keyof ContactFormData,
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

                <div className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 pb-20 pt-32 lg:grid-cols-[1fr_0.9fr] lg:px-8">
                    <div>
                        <Link
                            to="/unit/mi01"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-100 transition hover:text-white"
                        >
                            <ArrowLeft size={18} />
                            Kembali ke Beranda MTs NW Al Ikhlas
                        </Link>

                        <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur-md">
                            <MessageCircle size={17} />
                            Kontak MTs NW Al Ikhlas
                        </div>

                        <h1 className="mt-6 text-4xl font-black leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                            Hubungi
                            <span className="block text-emerald-200">
                                MTs NW Al Ikhlas Bagik Payung
                            </span>
                        </h1>

                        <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-50 sm:text-lg">
                            Kami siap membantu memberikan informasi mengenai
                            profil sekolah, program pembelajaran, fasilitas,
                            kegiatan, dan penerimaan peserta didik baru.
                        </p>

                        <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                            <a
                                href="#form-kontak"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-6 py-3.5 font-bold text-green-800 shadow-xl transition hover:-translate-y-0.5 hover:bg-emerald-50"
                            >
                                Kirim Pesan
                                <ArrowRight size={18} />
                            </a>

                            <a
                                href="https://wa.me/6280000000000"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-6 py-3.5 font-bold text-white backdrop-blur-md transition hover:bg-white/20"
                            >
                                <MessageCircle size={18} />
                                WhatsApp
                            </a>
                        </div>

                        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 text-sm text-emerald-50">
                            {[
                                "Respons ramah",
                                "Informasi jelas",
                                "Pelayanan terbuka",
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
                                src="/images/unit/mts/contact/hero-contact.jpg"
                                alt="Kontak MTs NW Al Ikhlas Bagik Payung"
                                className="h-[400px] w-full rounded-[2rem] object-cover sm:h-[470px]"
                            />
                        </div>

                        <div className="absolute -bottom-7 left-4 rounded-3xl bg-white p-5 text-slate-800 shadow-2xl sm:left-8">
                            <div className="flex items-center gap-4">
                                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Phone size={28} />
                                </div>

                                <div>
                                    <p className="text-sm text-slate-500">
                                        Layanan Informasi
                                    </p>

                                    <p className="font-black">
                                        Siap Membantu Anda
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
                            to="/unit/ra"
                            className="transition hover:text-green-700"
                        >
                            MTs NW Al Ikhlas
                        </Link>

                        <span>/</span>

                        <span className="font-semibold text-green-700">
                            Kontak
                        </span>
                    </div>
                </div>
            </section>

            {/* STATISTICS */}
            <section className="px-6 py-16 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {contactStats.map((item) => {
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
                                    <p className="text-xl font-black text-slate-900">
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
                            <School size={17} />
                            Layanan Informasi
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Kami Terbuka untuk Pertanyaan dan Kunjungan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            MI NW 01 Bagik Payung menyediakan layanan informasi
                            bagi orang tua, calon peserta didik, alumni, dan
                            masyarakat yang ingin mengenal sekolah lebih dekat.
                        </p>

                        <p className="mt-4 leading-8 text-slate-600">
                            Anda dapat menghubungi sekolah melalui telepon,
                            WhatsApp, email, formulir kontak, atau datang
                            langsung pada jam pelayanan.
                        </p>

                        <div className="mt-8 grid gap-4 sm:grid-cols-2">
                            {[
                                "Informasi PPDB",
                                "Konsultasi program pendidikan",
                                "Informasi administrasi",
                                "Jadwal kunjungan sekolah",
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

                    <div className="relative">
                        <div className="overflow-hidden rounded-[2.5rem] shadow-2xl">
                            <img
                                src="/images/unit/mts/contact/pelayanan-kontak.jpg"
                                alt="Pelayanan informasi MTs NW Al Ikhlas"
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
                                        Pelayanan Ramah
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-500">
                                        Kami berusaha memberikan informasi
                                        secara jelas, cepat, dan mudah dipahami.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT CARDS */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <Phone size={17} />
                            Informasi Kontak
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Pilih Cara Menghubungi Kami
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Gunakan saluran komunikasi yang paling mudah bagi
                            Anda.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                        {contactInformation.map((item) => {
                            const Icon = item.icon;

                            return (
                                <article
                                    key={item.id}
                                    className="group flex flex-col rounded-3xl border border-slate-200 bg-slate-50 p-7 transition hover:-translate-y-2 hover:border-green-200 hover:bg-white hover:shadow-xl"
                                >
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                        <Icon size={27} />
                                    </div>

                                    <h3 className="mt-6 text-xl font-black text-slate-900">
                                        {item.title}
                                    </h3>

                                    <p className="mt-3 break-words font-bold text-green-700">
                                        {item.value}
                                    </p>

                                    <p className="mt-3 flex-1 text-sm leading-7 text-slate-600">
                                        {item.description}
                                    </p>

                                    {item.href && (
                                        <a
                                            href={item.href}
                                            target={
                                                item.href.startsWith("http")
                                                    ? "_blank"
                                                    : undefined
                                            }
                                            rel={
                                                item.href.startsWith("http")
                                                    ? "noreferrer"
                                                    : undefined
                                            }
                                            className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700"
                                        >
                                            Hubungi Sekarang
                                            <ArrowRight size={16} />
                                        </a>
                                    )}
                                </article>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* MAP AND SERVICE HOURS */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-slate-200 bg-white shadow-xl lg:grid-cols-[1.15fr_0.85fr]">
                    {/* MAP */}
                    <div className="relative min-h-[540px] bg-slate-200">
                        <iframe
                            title="Lokasi MTs NW Al Ikhlas Bagik Payung"
                            src="https://www.google.com/maps?q=Bagik%20Payung%20Suralaga%20Lombok%20Timur&output=embed"
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            className="absolute inset-0 h-full w-full border-0"
                        />

                        <div className="absolute bottom-6 left-6 right-6 rounded-3xl bg-white/95 p-5 shadow-xl backdrop-blur-md sm:right-auto sm:max-w-sm">
                            <div className="flex items-start gap-4">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Navigation size={23} />
                                </div>

                                <div>
                                    <p className="font-black text-slate-900">
                                        MTs NW Al Ikhlas Bagik Payung
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-slate-600">
                                        Kecamatan Suralaga, Kabupaten Lombok
                                        Timur, Nusa Tenggara Barat
                                    </p>

                                    <a
                                        href="https://maps.google.com"
                                        target="_blank"
                                        rel="noreferrer"
                                        className="mt-3 inline-flex items-center gap-2 text-sm font-bold text-green-700"
                                    >
                                        Buka Petunjuk Arah
                                        <ArrowRight size={15} />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* SERVICE HOURS */}
                    <div className="p-8 sm:p-12">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Clock3 size={17} />
                            Jam Pelayanan
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900">
                            Waktu Pelayanan Sekolah
                        </h2>

                        <p className="mt-4 leading-8 text-slate-600">
                            Hubungi atau kunjungi sekolah pada jam berikut agar
                            kami dapat memberikan pelayanan secara optimal.
                        </p>

                        <div className="mt-8 divide-y divide-slate-200 overflow-hidden rounded-3xl border border-slate-200">
                            {serviceHours.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between gap-4 bg-slate-50 px-5 py-4"
                                >
                                    <div>
                                        <p className="font-black text-slate-900">
                                            {item.day}
                                        </p>

                                        <p className="mt-1 text-sm text-slate-500">
                                            {item.time}
                                        </p>
                                    </div>

                                    <span
                                        className={`rounded-full px-3 py-1.5 text-xs font-bold ${item.status === "Buka"
                                            ? "bg-green-100 text-green-700"
                                            : "bg-slate-200 text-slate-600"
                                            }`}
                                    >
                                        {item.status}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4">
                            <CalendarDays
                                size={21}
                                className="mt-0.5 shrink-0 text-amber-600"
                            />

                            <p className="text-sm leading-7 text-amber-800">
                                Jam pelayanan dapat berubah saat libur nasional,
                                kegiatan sekolah, atau bulan Ramadan.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CONTACT FORM */}
            <section
                id="form-kontak"
                className="scroll-mt-24 bg-white px-6 py-24 lg:px-8"
            >
                <div className="mx-auto grid max-w-7xl overflow-hidden rounded-[2.5rem] border border-slate-200 bg-slate-50 shadow-xl lg:grid-cols-[0.75fr_1.25fr]">
                    {/* FORM INTRO */}
                    <div className="bg-linear-to-br from-green-950 via-emerald-900 to-green-700 p-8 text-white sm:p-12">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-emerald-100">
                            <Send size={17} />
                            Kirim Pesan
                        </span>

                        <h2 className="mt-6 text-3xl font-black leading-tight">
                            Sampaikan Pertanyaan atau Pesan Anda
                        </h2>

                        <p className="mt-5 leading-8 text-emerald-100">
                            Isi formulir dengan data yang benar agar kami dapat
                            menghubungi Anda dan memberikan informasi yang
                            sesuai.
                        </p>

                        <div className="mt-10 space-y-5">
                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <ShieldCheck size={21} />
                                </div>

                                <div>
                                    <p className="font-black">
                                        Data Digunakan Secukupnya
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-emerald-100">
                                        Data kontak digunakan untuk menanggapi
                                        pesan yang Anda kirimkan.
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10">
                                    <MessageCircle size={21} />
                                </div>

                                <div>
                                    <p className="font-black">
                                        Respons pada Jam Kerja
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-emerald-100">
                                        Pesan akan ditanggapi pada jam pelayanan
                                        sekolah.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FORM */}
                    <form
                        onSubmit={handleSubmit}
                        className="p-8 sm:p-12"
                    >
                        <p className="text-sm font-bold text-green-700">
                            Formulir Kontak
                        </p>

                        <h3 className="mt-2 text-2xl font-black text-slate-900">
                            Lengkapi Data Anda
                        </h3>

                        {isSubmitted && (
                            <div className="mt-7 flex items-start gap-3 rounded-2xl border border-green-200 bg-green-50 p-4">
                                <CheckCircle2
                                    size={22}
                                    className="mt-0.5 shrink-0 text-green-700"
                                />

                                <div>
                                    <p className="font-black text-green-800">
                                        Pesan berhasil dicatat
                                    </p>

                                    <p className="mt-1 text-sm leading-6 text-green-700">
                                        Formulir ini masih simulasi frontend.
                                        Hubungkan ke API agar pesan benar-benar
                                        terkirim.
                                    </p>
                                </div>
                            </div>
                        )}

                        <div className="mt-8 grid gap-5 sm:grid-cols-2">
                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="name"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nama Lengkap
                                </label>

                                <div className="relative mt-2">
                                    <UserRound
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="name"
                                        type="text"
                                        required
                                        value={formData.name}
                                        onChange={(event) =>
                                            updateField(
                                                "name",
                                                event.target.value,
                                            )
                                        }
                                        placeholder="Masukkan nama lengkap"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="email"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Email
                                </label>

                                <div className="relative mt-2">
                                    <Mail
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

                                    <input
                                        id="email"
                                        type="email"
                                        required
                                        value={formData.email}
                                        onChange={(event) =>
                                            updateField(
                                                "email",
                                                event.target.value,
                                            )
                                        }
                                        placeholder="nama@email.com"
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="phone"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Nomor WhatsApp
                                </label>

                                <div className="relative mt-2">
                                    <Phone
                                        size={19}
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"
                                    />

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
                                        className="w-full rounded-2xl border border-slate-200 bg-white py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                    />
                                </div>
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="subject"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Subjek
                                </label>

                                <select
                                    id="subject"
                                    required
                                    value={formData.subject}
                                    onChange={(event) =>
                                        updateField(
                                            "subject",
                                            event.target.value,
                                        )
                                    }
                                    className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-800 outline-none transition focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                >
                                    <option value="">
                                        Pilih subjek pesan
                                    </option>

                                    <option value="Informasi PPDB">
                                        Informasi PPDB
                                    </option>

                                    <option value="Program Pembelajaran">
                                        Program Pembelajaran
                                    </option>

                                    <option value="Administrasi">
                                        Administrasi
                                    </option>

                                    <option value="Kunjungan Sekolah">
                                        Kunjungan Sekolah
                                    </option>

                                    <option value="Kerja Sama">
                                        Kerja Sama
                                    </option>

                                    <option value="Lainnya">
                                        Lainnya
                                    </option>
                                </select>
                            </div>

                            <div className="sm:col-span-2">
                                <label
                                    htmlFor="message"
                                    className="text-sm font-bold text-slate-700"
                                >
                                    Pesan
                                </label>

                                <textarea
                                    id="message"
                                    required
                                    rows={6}
                                    value={formData.message}
                                    onChange={(event) =>
                                        updateField(
                                            "message",
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Tuliskan pertanyaan atau pesan Anda"
                                    className="mt-2 w-full resize-none rounded-2xl border border-slate-200 bg-white px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-green-500 focus:ring-4 focus:ring-green-100"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-green-700 px-6 py-4 font-black text-white shadow-lg transition hover:bg-green-800 sm:w-auto"
                        >
                            <Send size={19} />
                            Kirim Pesan
                        </button>
                    </form>
                </div>
            </section>

            {/* SOCIAL MEDIA */}
            <section className="px-6 py-24 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mx-auto max-w-3xl text-center">
                        <span className="inline-flex items-center gap-2 rounded-full bg-green-100 px-4 py-2 text-sm font-bold text-green-700">
                            <Sparkles size={17} />
                            Media Sosial
                        </span>

                        <h2 className="mt-5 text-3xl font-black text-slate-900 sm:text-4xl">
                            Ikuti Informasi dan Kegiatan Kami
                        </h2>

                        <p className="mt-5 leading-8 text-slate-600">
                            Dapatkan dokumentasi kegiatan, pengumuman, dan
                            informasi terbaru melalui media sosial MTs NW Al Ikhlas.
                        </p>
                    </div>

                    <div className="mt-14 grid gap-6 md:grid-cols-3">
                        <a
                            href="https://instagram.com"
                            target="_blank"
                            rel="noreferrer"
                            className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-pink-100 text-pink-600">
                                <FaInstagram size={27} />
                            </div>

                            <h3 className="mt-6 text-xl font-black text-slate-900">
                                Instagram
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                Dokumentasi kegiatan dan informasi singkat
                                MTs NW Al Ikhlas Bagik Payung.
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700">
                                Kunjungi Instagram
                                <ArrowRight size={16} />
                            </span>
                        </a>

                        <a
                            href="https://facebook.com"
                            target="_blank"
                            rel="noreferrer"
                            className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
                                <FaFacebookF size={27} />
                            </div>

                            <h3 className="mt-6 text-xl font-black text-slate-900">
                                Facebook
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                Berita sekolah, agenda, dan informasi bagi orang
                                tua serta masyarakat.
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700">
                                Kunjungi Facebook
                                <ArrowRight size={16} />
                            </span>
                        </a>

                        <a
                            href="https://youtube.com"
                            target="_blank"
                            rel="noreferrer"
                            className="group rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-2 hover:border-green-200 hover:shadow-xl"
                        >
                            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-100 text-red-600">
                                <FaYoutube size={27} />
                            </div>

                            <h3 className="mt-6 text-xl font-black text-slate-900">
                                YouTube
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-slate-600">
                                Video profil, pembelajaran, pentas seni, dan
                                dokumentasi sekolah.
                            </p>

                            <span className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-green-700">
                                Kunjungi YouTube
                                <ArrowRight size={16} />
                            </span>
                        </a>
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="bg-white px-6 py-24 lg:px-8">
                <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[0.75fr_1.25fr]">
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-bold text-emerald-700">
                            <HelpCircle size={17} />
                            Pertanyaan Umum
                        </span>

                        <h2 className="mt-5 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">
                            Informasi yang Sering Ditanyakan
                        </h2>

                        <p className="mt-6 leading-8 text-slate-600">
                            Beberapa jawaban singkat mengenai layanan kontak,
                            kunjungan, PPDB, dan konsultasi dengan guru.
                        </p>

                        <div className="mt-8 rounded-3xl bg-green-50 p-6">
                            <MessageCircle
                                size={28}
                                className="text-green-700"
                            />

                            <h3 className="mt-4 text-xl font-black text-slate-900">
                                Butuh bantuan lebih lanjut?
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-slate-600">
                                Hubungi kami melalui WhatsApp untuk mendapatkan
                                respons lebih cepat pada jam pelayanan.
                            </p>
                        </div>
                    </div>

                    <div className="space-y-4">
                        {faqItems.map((item) => {
                            const isOpen = openFAQ === item.id;

                            return (
                                <article
                                    key={item.id}
                                    className="overflow-hidden rounded-3xl border border-slate-200 bg-slate-50"
                                >
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setOpenFAQ(
                                                isOpen ? null : item.id,
                                            )
                                        }
                                        aria-expanded={isOpen}
                                        className="flex w-full items-center justify-between gap-5 p-6 text-left"
                                    >
                                        <span className="font-black text-slate-900">
                                            {item.question}
                                        </span>

                                        <span
                                            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-100 text-green-700 transition ${isOpen ? "rotate-180" : ""
                                                }`}
                                        >
                                            <ChevronDown size={20} />
                                        </span>
                                    </button>

                                    {isOpen && (
                                        <div className="border-t border-slate-200 px-6 py-5">
                                            <p className="leading-8 text-slate-600">
                                                {item.answer}
                                            </p>
                                        </div>
                                    )}
                                </article>
                            );
                        })}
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
                                Informasi MTs NW Al Ikhlas
                            </p>

                            <h2 className="mt-3 text-3xl font-black sm:text-4xl">
                                Mari Mengenal MTs NW Al Ikhlas Bagik Payung Lebih Dekat
                            </h2>

                            <p className="mt-5 leading-8 text-emerald-50">
                                Hubungi kami untuk informasi program pendidikan,
                                fasilitas, kegiatan, dan penerimaan peserta
                                didik baru.
                            </p>
                        </div>

                        <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col">
                            <Link
                                to="/unit/mts/ppdb"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-7 py-4 font-black text-green-800 shadow-xl transition hover:bg-emerald-50"
                            >
                                Informasi PPDB
                                <ArrowRight size={19} />
                            </Link>

                            <a
                                href="https://wa.me/6280000000000"
                                target="_blank"
                                rel="noreferrer"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border border-white/30 bg-white/10 px-7 py-4 font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                <MessageCircle size={19} />
                                WhatsApp
                            </a>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}