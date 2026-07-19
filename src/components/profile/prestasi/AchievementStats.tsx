
import {
    Award,
    Building2,
    Medal,
    Trophy,
    Users,
    type LucideIcon,
} from "lucide-react";

interface AchievementStat {
    id: number;
    value: string;
    label: string;
    description: string;
    icon: LucideIcon;
}

const achievementStats: AchievementStat[] = [
    {
        id: 1,
        value: "50+",
        label: "Total Penghargaan",
        description:
            "Penghargaan akademik dan nonakademik yang telah diraih.",
        icon: Trophy,
    },
    {
        id: 2,
        value: "25+",
        label: "Juara Kompetisi",
        description:
            "Prestasi dari berbagai perlombaan tingkat daerah hingga nasional.",
        icon: Medal,
    },
    {
        id: 3,
        value: "120+",
        label: "Siswa Berprestasi",
        description:
            "Peserta didik yang aktif berkarya dan mengharumkan nama yayasan.",
        icon: Users,
    },
    {
        id: 4,
        value: "6",
        label: "Unit Pendidikan",
        description:
            "Unit pendidikan yang berkontribusi dalam pencapaian prestasi.",
        icon: Building2,
    },
];

export default function AchievementStats() {
    return (
        <section
            aria-labelledby="achievement-stats-title"
            className="relative overflow-hidden bg-slate-50 py-20 sm:py-24"
        >
            {/* Dekorasi latar belakang */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-20 h-80 w-80 rounded-full bg-emerald-200/40 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-amber-200/40 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                {/* Header section */}
                <div className="mx-auto max-w-3xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                        <Award className="h-4 w-4" />
                        Pencapaian Yayasan
                    </div>

                    <h2
                        id="achievement-stats-title"
                        className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
                    >
                        Prestasi yang Terus
                        <span className="block text-emerald-700">
                            Tumbuh dan Menginspirasi
                        </span>
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                        Setiap pencapaian merupakan hasil dari kerja keras,
                        kedisiplinan, pembinaan, serta dukungan seluruh keluarga
                        besar Yayasan Pondok Pesantren Al Ikhlas NW Bagik
                        Payung.
                    </p>
                </div>

                {/* Stats grid */}
                <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {achievementStats.map((stat, index) => {
                        const Icon = stat.icon;

                        return (
                            <article
                                key={stat.id}
                                className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-emerald-200 hover:shadow-xl hover:shadow-emerald-950/5 sm:p-7"
                            >
                                {/* Nomor dekoratif */}
                                <span
                                    aria-hidden="true"
                                    className="absolute right-5 top-3 text-7xl font-black text-slate-100 transition-colors duration-300 group-hover:text-emerald-50"
                                >
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                {/* Garis bagian atas */}
                                <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-emerald-700 via-green-500 to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                <div className="relative">
                                    {/* Icon */}
                                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700 transition duration-300 group-hover:scale-105 group-hover:bg-emerald-700 group-hover:text-white">
                                        <Icon
                                            aria-hidden="true"
                                            className="h-7 w-7"
                                        />
                                    </div>

                                    {/* Value */}
                                    <p className="mt-7 text-4xl font-black tracking-tight text-slate-900 sm:text-5xl">
                                        {stat.value}
                                    </p>

                                    {/* Label */}
                                    <h3 className="mt-3 text-lg font-bold text-slate-900">
                                        {stat.label}
                                    </h3>

                                    {/* Description */}
                                    <p className="mt-3 text-sm leading-6 text-slate-600">
                                        {stat.description}
                                    </p>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* Informasi tambahan */}
                <div className="mt-10 rounded-3xl border border-emerald-200 bg-emerald-950 px-6 py-7 shadow-xl shadow-emerald-950/10 sm:px-8 lg:flex lg:items-center lg:justify-between lg:gap-10">
                    <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-emerald-950">
                            <Trophy className="h-6 w-6" />
                        </div>

                        <div>
                            <h3 className="text-lg font-bold text-white sm:text-xl">
                                Bersama Mencetak Generasi Berprestasi
                            </h3>

                            <p className="mt-2 max-w-3xl text-sm leading-6 text-emerald-100/80 sm:text-base">
                                Data statistik akan terus diperbarui sesuai
                                dengan pencapaian terbaru dari seluruh peserta
                                didik, guru, dan unit pendidikan.
                            </p>
                        </div>
                    </div>

                    <a
                        href="#daftar-prestasi"
                        className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-amber-300 px-6 py-3 text-sm font-bold text-emerald-950 transition hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950 lg:mt-0 lg:w-auto lg:shrink-0"
                    >
                        Lihat Semua Prestasi
                    </a>
                </div>
            </div>
        </section>
    );
}