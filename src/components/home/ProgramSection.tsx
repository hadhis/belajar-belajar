import type { LucideIcon } from "lucide-react";
import {
    ArrowRight,
    BookOpenCheck,
    BrainCircuit,
    GraduationCap,
    Languages,
    Landmark,
    UsersRound,
} from "lucide-react";
import { Link } from "react-router-dom";

interface ProgramItem {
    id: number;
    title: string;
    description: string;
    icon: LucideIcon;
    href: string;
    badge: string;
}

const programs: ProgramItem[] = [
    {
        id: 1,
        title: "Tahfiz Al-Qur'an",
        description:
            "Program pembinaan hafalan Al-Qur'an yang terarah, bertahap, dan didampingi oleh pembimbing.",
        icon: BookOpenCheck,
        href: "/program-unggulan/tahfiz",
        badge: "Keagamaan",
    },
    {
        id: 2,
        title: "Pembinaan Karakter",
        description:
            "Pembiasaan akhlak, kedisiplinan, tanggung jawab, dan kepedulian sosial dalam kehidupan sehari-hari.",
        icon: UsersRound,
        href: "/program-unggulan/pembinaan-karakter",
        badge: "Karakter",
    },
    {
        id: 3,
        title: "Bahasa Arab dan Inggris",
        description:
            "Penguatan kemampuan komunikasi melalui pembelajaran bahasa yang aktif dan kontekstual.",
        icon: Languages,
        href: "/program-unggulan/bahasa",
        badge: "Bahasa",
    },
    {
        id: 4,
        title: "Sains dan Teknologi",
        description:
            "Pembelajaran berbasis proyek untuk mengembangkan kemampuan berpikir kritis, kreatif, dan inovatif.",
        icon: BrainCircuit,
        href: "/program-unggulan/sains-teknologi",
        badge: "Akademik",
    },
    {
        id: 5,
        title: "Kajian Keislaman",
        description:
            "Pendalaman nilai-nilai keislaman melalui kajian rutin, praktik ibadah, dan kegiatan pesantren.",
        icon: Landmark,
        href: "/program-unggulan/kajian-keislaman",
        badge: "Pesantren",
    },
    {
        id: 6,
        title: "Persiapan Prestasi",
        description:
            "Pendampingan akademik dan nonakademik untuk membantu peserta didik berkembang dan berprestasi.",
        icon: GraduationCap,
        href: "/program-unggulan/prestasi",
        badge: "Pengembangan",
    },
];

export default function ProgramSection() {
    return (
        <section className="relative overflow-hidden bg-white py-20 sm:py-24">
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0"
            >
                <div className="absolute -left-24 top-20 h-72 w-72 rounded-full bg-emerald-100/70 blur-3xl" />
                <div className="absolute -right-24 bottom-10 h-80 w-80 rounded-full bg-lime-100/60 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                        Program Unggulan
                    </span>

                    <h2 className="mt-5 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Membentuk Generasi
                        <span className="block text-emerald-700">
                            Berilmu, Beriman, dan Berprestasi
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                        Program dirancang untuk mengembangkan kemampuan
                        akademik, keagamaan, karakter, bahasa, serta keterampilan
                        peserta didik secara seimbang.
                    </p>
                </div>

                {/* Daftar program */}
                <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {programs.map((program) => {
                        const Icon = program.icon;

                        return (
                            <article
                                key={program.id}
                                className="group relative overflow-hidden rounded-[28px] border border-slate-200 bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-emerald-200 hover:shadow-xl"
                            >
                                <div className="absolute right-0 top-0 h-28 w-28 translate-x-10 -translate-y-10 rounded-full bg-emerald-50 transition duration-300 group-hover:scale-125" />

                                <div className="relative">
                                    <div className="flex items-start justify-between gap-4">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition duration-300 group-hover:bg-emerald-700 group-hover:text-white">
                                            <Icon size={26} />
                                        </div>

                                        <span className="rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600">
                                            {program.badge}
                                        </span>
                                    </div>

                                    <h3 className="mt-6 text-xl font-bold text-slate-900">
                                        {program.title}
                                    </h3>

                                    <p className="mt-3 text-sm leading-7 text-slate-600">
                                        {program.description}
                                    </p>

                                    <Link
                                        to={program.href}
                                        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition group-hover:gap-3"
                                    >
                                        Lihat program
                                        <ArrowRight size={17} />
                                    </Link>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* CTA bawah */}
                <div className="mt-12 flex justify-center">
                    <Link
                        to="/program-unggulan"
                        className="group inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-emerald-700/20 transition duration-300 hover:-translate-y-0.5 hover:bg-emerald-800"
                    >
                        Lihat Semua Program

                        <ArrowRight
                            size={18}
                            className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}