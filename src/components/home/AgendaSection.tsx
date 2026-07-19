import {
    ArrowRight,
    CalendarDays,
    Clock3,
    MapPin,
} from "lucide-react";
import { Link } from "react-router-dom";

interface AgendaItem {
    id: number;
    title: string;
    description: string;
    date: string;
    month: string;
    year: string;
    time: string;
    location: string;
    category: string;
    href: string;
}

const agendas: AgendaItem[] = [
    {
        id: 1,
        title: "Rapat Koordinasi Tahun Ajaran Baru",
        description:
            "Rapat koordinasi bersama pimpinan yayasan, kepala unit, guru, dan tenaga kependidikan.",
        date: "18",
        month: "JUL",
        year: "2026",
        time: "08.00 - 11.00 WITA",
        location: "Aula Yayasan Al Ikhlas NW",
        category: "Rapat",
        href: "/agenda/rapat-koordinasi-tahun-ajaran-baru",
    },
    {
        id: 2,
        title: "Masa Ta'aruf Siswa Madrasah",
        description:
            "Kegiatan pengenalan lingkungan sekolah, budaya belajar, dan pembinaan karakter peserta didik baru.",
        date: "21",
        month: "JUL",
        year: "2026",
        time: "07.30 - 12.00 WITA",
        location: "Seluruh Unit Pendidikan",
        category: "Pendidikan",
        href: "/agenda/matsama-2026",
    },
    {
        id: 3,
        title: "Pengajian Akbar dan Santunan",
        description:
            "Pengajian bersama masyarakat dan santunan untuk anak yatim serta keluarga yang membutuhkan.",
        date: "27",
        month: "JUL",
        year: "2026",
        time: "19.30 - Selesai",
        location: "Masjid Pondok Pesantren",
        category: "Keagamaan",
        href: "/agenda/pengajian-akbar-dan-santunan",
    },
    {
        id: 4,
        title: "Seleksi Lomba Akademik dan Keagamaan",
        description:
            "Seleksi peserta untuk mengikuti lomba tingkat kecamatan, kabupaten, dan provinsi.",
        date: "03",
        month: "AGS",
        year: "2026",
        time: "08.00 - 13.00 WITA",
        location: "Gedung Serbaguna Yayasan",
        category: "Prestasi",
        href: "/agenda/seleksi-lomba-akademik",
    },
];

export default function AgendaSection() {
    const [featuredAgenda, ...otherAgendas] = agendas;

    return (
        <section className="relative overflow-hidden bg-slate-50 py-20 sm:py-24">
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl" />
                <div className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-lime-100/60 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
                    <div className="max-w-3xl">
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            <CalendarDays size={17} />
                            Agenda Yayasan
                        </span>

                        <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                            Jadwal Kegiatan
                            <span className="block text-emerald-700">
                                Terdekat dan Terbaru
                            </span>
                        </h2>

                        <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                            Ikuti berbagai agenda pendidikan, keagamaan,
                            pengembangan siswa, dan kegiatan sosial Yayasan
                            Pondok Pesantren Al Ikhlas NW Bagik Payung.
                        </p>
                    </div>

                    <Link
                        to="/agenda"
                        className="group inline-flex w-fit items-center gap-2 rounded-2xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                    >
                        Lihat Semua Agenda

                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>

                {/* Isi agenda */}
                <div className="mt-12 grid gap-7 lg:grid-cols-5">
                    {/* Agenda utama */}
                    <article className="relative overflow-hidden rounded-[32px] bg-linear-to-br from-green-950 via-emerald-900 to-green-800 p-7 text-white shadow-xl sm:p-9 lg:col-span-2">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0"
                        >
                            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
                            <div className="absolute -bottom-20 -left-16 h-64 w-64 rounded-full bg-lime-300/10 blur-3xl" />
                        </div>

                        <div className="relative">
                            <div className="flex items-start justify-between gap-4">
                                <div className="rounded-3xl bg-white p-4 text-center shadow-lg">
                                    <p className="text-4xl font-extrabold text-emerald-700">
                                        {featuredAgenda.date}
                                    </p>

                                    <p className="mt-1 text-xs font-bold tracking-[0.2em] text-slate-500">
                                        {featuredAgenda.month}
                                    </p>

                                    <p className="mt-1 text-xs font-semibold text-slate-400">
                                        {featuredAgenda.year}
                                    </p>
                                </div>

                                <span className="rounded-full bg-lime-300 px-4 py-2 text-xs font-bold text-green-950">
                                    Agenda Terdekat
                                </span>
                            </div>

                            <p className="mt-8 text-sm font-semibold uppercase tracking-[0.18em] text-lime-300">
                                {featuredAgenda.category}
                            </p>

                            <h3 className="mt-3 text-2xl font-bold leading-tight sm:text-3xl">
                                {featuredAgenda.title}
                            </h3>

                            <p className="mt-4 text-sm leading-7 text-white/80">
                                {featuredAgenda.description}
                            </p>

                            <div className="mt-7 space-y-4">
                                <div className="flex items-start gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                                        <Clock3 size={18} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-white/60">
                                            Waktu
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-white">
                                            {featuredAgenda.time}
                                        </p>
                                    </div>
                                </div>

                                <div className="flex items-start gap-3">
                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/10 text-lime-300">
                                        <MapPin size={18} />
                                    </div>

                                    <div>
                                        <p className="text-xs font-medium uppercase tracking-wide text-white/60">
                                            Lokasi
                                        </p>

                                        <p className="mt-1 text-sm font-semibold text-white">
                                            {featuredAgenda.location}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <Link
                                to={featuredAgenda.href}
                                className="group mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-5 py-3 text-sm font-bold text-emerald-800 transition hover:bg-lime-300 hover:text-green-950"
                            >
                                Lihat Detail Agenda

                                <ArrowRight
                                    size={17}
                                    className="transition-transform duration-300 group-hover:translate-x-1"
                                />
                            </Link>
                        </div>
                    </article>

                    {/* Daftar agenda lainnya */}
                    <div className="grid gap-5 lg:col-span-3">
                        {otherAgendas.map((agenda) => (
                            <article
                                key={agenda.id}
                                className="group rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg sm:p-6"
                            >
                                <div className="grid gap-5 sm:grid-cols-[100px_1fr_auto] sm:items-center">
                                    {/* Tanggal */}
                                    <div className="flex w-fit items-center gap-3 rounded-2xl bg-emerald-50 px-4 py-3 sm:block sm:text-center">
                                        <p className="text-3xl font-extrabold text-emerald-700">
                                            {agenda.date}
                                        </p>

                                        <div>
                                            <p className="text-xs font-bold tracking-[0.16em] text-emerald-700">
                                                {agenda.month}
                                            </p>

                                            <p className="text-xs font-medium text-slate-400">
                                                {agenda.year}
                                            </p>
                                        </div>
                                    </div>

                                    {/* Konten */}
                                    <div>
                                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                            {agenda.category}
                                        </span>

                                        <h3 className="mt-3 text-lg font-bold leading-7 text-slate-900 transition group-hover:text-emerald-700 sm:text-xl">
                                            {agenda.title}
                                        </h3>

                                        <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                                            {agenda.description}
                                        </p>

                                        <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-xs text-slate-500">
                                            <span className="inline-flex items-center gap-1.5">
                                                <Clock3 size={14} />
                                                {agenda.time}
                                            </span>

                                            <span className="inline-flex items-center gap-1.5">
                                                <MapPin size={14} />
                                                {agenda.location}
                                            </span>
                                        </div>
                                    </div>

                                    {/* Tombol */}
                                    <Link
                                        to={agenda.href}
                                        aria-label={`Lihat agenda ${agenda.title}`}
                                        className="flex h-11 w-11 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition group-hover:bg-emerald-700 group-hover:text-white"
                                    >
                                        <ArrowRight size={18} />
                                    </Link>
                                </div>
                            </article>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}