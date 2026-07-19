
import {
    Award,
    CalendarDays,
    Medal,
    Sparkles,
    Trophy,
    type LucideIcon,
} from "lucide-react";

type TimelineIcon = "trophy" | "medal" | "award";

export interface AchievementTimelineItem {
    id: number;
    year: string;
    title: string;
    description: string;
    category: string;
    level: string;
    achievement: string;
    icon?: TimelineIcon;
}

interface AchievementTimelineProps {
    items?: AchievementTimelineItem[];
    title?: string;
    description?: string;
}

const iconMap: Record<TimelineIcon, LucideIcon> = {
    trophy: Trophy,
    medal: Medal,
    award: Award,
};

const defaultTimelineItems: AchievementTimelineItem[] = [
    {
        id: 1,
        year: "2022",
        title: "Awal Perkembangan Prestasi",
        description:
            "Peserta didik mulai aktif mengikuti berbagai perlombaan akademik, keagamaan, olahraga, serta seni di tingkat kecamatan dan kabupaten.",
        category: "Pengembangan",
        level: "Kabupaten",
        achievement: "8 penghargaan",
        icon: "award",
    },
    {
        id: 2,
        year: "2023",
        title: "Prestasi Tingkat Provinsi",
        description:
            "Beberapa unit pendidikan berhasil mengirimkan perwakilan terbaik dan memperoleh juara pada kompetisi tingkat Provinsi Nusa Tenggara Barat.",
        category: "Akademik dan Olahraga",
        level: "Provinsi",
        achievement: "12 penghargaan",
        icon: "medal",
    },
    {
        id: 3,
        year: "2024",
        title: "Pencapaian Nasional Pertama",
        description:
            "Peserta didik berhasil meraih prestasi tingkat nasional dalam bidang akademik, tahfiz Al-Qur'an, teknologi, dan karya tulis ilmiah.",
        category: "Akademik dan Keagamaan",
        level: "Nasional",
        achievement: "15 penghargaan",
        icon: "trophy",
    },
    {
        id: 4,
        year: "2025",
        title: "Peningkatan Prestasi Antarunit",
        description:
            "Seluruh unit pendidikan semakin aktif membangun program pembinaan, pelatihan rutin, serta pendampingan untuk siswa berprestasi.",
        category: "Lintas Unit Pendidikan",
        level: "Daerah dan Nasional",
        achievement: "20 penghargaan",
        icon: "medal",
    },
    {
        id: 5,
        year: "2026",
        title: "Generasi Berprestasi dan Inspiratif",
        description:
            "Yayasan terus memperkuat ekosistem pendidikan yang mendukung peserta didik untuk berkarya, berkompetisi, dan menginspirasi masyarakat.",
        category: "Pengembangan Berkelanjutan",
        level: "Nasional",
        achievement: "25+ penghargaan",
        icon: "trophy",
    },
];

export default function AchievementTimeline({
    items = defaultTimelineItems,
    title = "Perjalanan Prestasi Kami",
    description = "Rangkaian pencapaian yang menunjukkan perkembangan, kerja keras, dan semangat seluruh keluarga besar Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung.",
}: AchievementTimelineProps) {
    return (
        <section
            aria-labelledby="achievement-timeline-title"
            className="relative overflow-hidden bg-white py-20 sm:py-24"
        >
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-40 top-32 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-40 bottom-16 h-80 w-80 rounded-full bg-amber-100/70 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-700">
                        <Sparkles className="h-4 w-4" />
                        Jejak Pencapaian
                    </div>

                    <h2
                        id="achievement-timeline-title"
                        className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl"
                    >
                        {title}
                    </h2>

                    <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
                        {description}
                    </p>
                </div>

                {/* Timeline */}
                <div className="relative mt-16">
                    {/* Garis tengah desktop */}
                    <div
                        aria-hidden="true"
                        className="absolute left-5 top-0 h-full w-px bg-linear-to-b from-emerald-200 via-emerald-500 to-amber-300 md:left-1/2 md:-translate-x-1/2"
                    />

                    <div className="space-y-10 md:space-y-14">
                        {items.map((item, index) => {
                            const Icon = iconMap[item.icon ?? "award"];
                            const isLeft = index % 2 === 0;

                            return (
                                <article
                                    key={item.id}
                                    className="relative grid md:grid-cols-2 md:gap-16"
                                >
                                    {/* Titik timeline */}
                                    <div
                                        className="
                                            absolute
                                            left-5
                                            top-8
                                            z-20
                                            flex
                                            h-12
                                            w-12
                                            -translate-x-1/2
                                            items-center
                                            justify-center
                                            rounded-2xl
                                            border-4
                                            border-white
                                            bg-emerald-700
                                            text-white
                                            shadow-lg
                                            shadow-emerald-900/20
                                            md:left-1/2
                                        "
                                    >
                                        <Icon className="h-5 w-5" />
                                    </div>

                                    {/* Card kiri */}
                                    <div
                                        className={`
                                            ml-12
                                            md:ml-0
                                            ${isLeft
                                                ? "md:col-start-1"
                                                : "md:col-start-2"
                                            }
                                        `}
                                    >
                                        <div
                                            className={`
                                                group
                                                relative
                                                overflow-hidden
                                                rounded-3xl
                                                border
                                                border-slate-200
                                                bg-white
                                                p-6
                                                shadow-sm
                                                transition
                                                duration-300
                                                hover:-translate-y-1
                                                hover:border-emerald-200
                                                hover:shadow-xl
                                                hover:shadow-emerald-950/5
                                                sm:p-7
                                                ${isLeft
                                                    ? "md:text-right"
                                                    : "md:text-left"
                                                }
                                            `}
                                        >
                                            {/* Garis atas */}
                                            <div className="absolute inset-x-0 top-0 h-1 bg-linear-to-r from-emerald-700 via-green-500 to-amber-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                                            <div
                                                className={`
                                                    flex
                                                    flex-wrap
                                                    items-center
                                                    gap-3
                                                    ${isLeft
                                                        ? "md:justify-end"
                                                        : "md:justify-start"
                                                    }
                                                `}
                                            >
                                                <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-700">
                                                    <CalendarDays className="h-4 w-4" />
                                                    {item.year}
                                                </span>

                                                <span className="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-semibold text-amber-700">
                                                    {item.level}
                                                </span>
                                            </div>

                                            <h3 className="mt-5 text-xl font-black leading-snug text-slate-900 sm:text-2xl">
                                                {item.title}
                                            </h3>

                                            <p className="mt-4 text-sm leading-7 text-slate-600 sm:text-base">
                                                {item.description}
                                            </p>

                                            <div
                                                className={`
                                                    mt-6
                                                    flex
                                                    flex-col
                                                    gap-3
                                                    border-t
                                                    border-slate-200
                                                    pt-5
                                                    sm:flex-row
                                                    sm:items-center
                                                    sm:justify-between
                                                    ${isLeft
                                                        ? "md:flex-row-reverse"
                                                        : ""
                                                    }
                                                `}
                                            >
                                                <div
                                                    className={`
                                                        ${isLeft
                                                            ? "md:text-right"
                                                            : "md:text-left"
                                                        }
                                                    `}
                                                >
                                                    <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                                                        Kategori
                                                    </p>

                                                    <p className="mt-1 text-sm font-bold text-slate-800">
                                                        {item.category}
                                                    </p>
                                                </div>

                                                <div
                                                    className={`
                                                        flex
                                                        items-center
                                                        gap-3
                                                        rounded-2xl
                                                        bg-emerald-50
                                                        px-4
                                                        py-3
                                                        ${isLeft
                                                            ? "md:flex-row-reverse"
                                                            : ""
                                                        }
                                                    `}
                                                >
                                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-700 text-white">
                                                        <Trophy className="h-5 w-5" />
                                                    </div>

                                                    <div
                                                        className={
                                                            isLeft
                                                                ? "md:text-right"
                                                                : ""
                                                        }
                                                    >
                                                        <p className="text-xs text-slate-500">
                                                            Total Pencapaian
                                                        </p>

                                                        <p className="font-bold text-emerald-800">
                                                            {item.achievement}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}