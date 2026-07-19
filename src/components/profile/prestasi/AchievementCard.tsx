
import {
    ArrowUpRight,
    Award,
    Calendar,
    MapPin,
    Medal,
    Trophy,
} from "lucide-react";

export interface AchievementCardProps {
    title: string;
    category: string;
    level: "Sekolah" | "Kecamatan" | "Kabupaten" | "Provinsi" | "Nasional" | "Internasional";
    year: string;
    location: string;
    image: string;
    winner: string;
    description: string;
    badge?: string;
}

const levelColor = {
    Sekolah: "bg-slate-100 text-slate-700",
    Kecamatan: "bg-blue-100 text-blue-700",
    Kabupaten: "bg-emerald-100 text-emerald-700",
    Provinsi: "bg-orange-100 text-orange-700",
    Nasional: "bg-amber-100 text-amber-700",
    Internasional: "bg-violet-100 text-violet-700",
};

export default function AchievementCard({
    title,
    category,
    level,
    year,
    location,
    image,
    winner,
    description,
    badge = "Juara",
}: AchievementCardProps) {
    return (
        <article
            className="
                group
                overflow-hidden
                rounded-3xl
                border
                border-slate-200
                bg-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-2
                hover:border-emerald-200
                hover:shadow-2xl
                hover:shadow-emerald-900/10
            "
        >
            {/* ================= IMAGE ================= */}

            <div className="relative overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="
                        aspect-[4/3]
                        w-full
                        object-cover
                        transition-transform
                        duration-500
                        group-hover:scale-110
                    "
                />

                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />

                {/* Badge kiri */}
                <div className="absolute left-5 top-5">
                    <span className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-4 py-2 text-xs font-bold text-emerald-950 shadow-lg">
                        <Trophy className="h-4 w-4" />
                        {badge}
                    </span>
                </div>

                {/* Level */}
                <div className="absolute bottom-5 left-5">
                    <span
                        className={`
                            inline-flex
                            items-center
                            gap-2
                            rounded-full
                            px-3
                            py-1.5
                            text-xs
                            font-semibold
                            backdrop-blur-sm
                            ${levelColor[level]}
                        `}
                    >
                        <Medal className="h-4 w-4" />
                        {level}
                    </span>
                </div>
            </div>

            {/* ================= CONTENT ================= */}

            <div className="p-6">
                {/* Category */}
                <span className="inline-flex rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                    {category}
                </span>

                {/* Title */}
                <h3
                    className="
                        mt-4
                        line-clamp-2
                        text-xl
                        font-extrabold
                        leading-snug
                        text-slate-900
                    "
                >
                    {title}
                </h3>

                {/* Description */}
                <p
                    className="
                        mt-4
                        line-clamp-3
                        text-sm
                        leading-7
                        text-slate-600
                    "
                >
                    {description}
                </p>

                {/* Divider */}

                <div className="my-6 h-px bg-slate-200" />

                {/* Winner */}

                <div className="flex items-start gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                        <Award className="h-5 w-5" />
                    </div>

                    <div>
                        <p className="text-xs text-slate-500">
                            Peraih Prestasi
                        </p>

                        <h4 className="font-bold text-slate-900">
                            {winner}
                        </h4>
                    </div>
                </div>

                {/* Info */}

                <div className="mt-6 space-y-3">
                    <div className="flex items-center gap-3 text-sm text-slate-600">
                        <Calendar className="h-4 w-4 text-emerald-600" />

                        <span>{year}</span>
                    </div>

                    <div className="flex items-center gap-3 text-sm text-slate-600">
                        <MapPin className="h-4 w-4 text-emerald-600" />

                        <span>{location}</span>
                    </div>
                </div>

                {/* Button */}

                <button
                    className="
                        mt-8
                        inline-flex
                        items-center
                        gap-2
                        rounded-xl
                        bg-emerald-700
                        px-5
                        py-3
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-emerald-800
                    "
                >
                    Lihat Detail

                    <ArrowUpRight className="h-4 w-4 transition group-hover:translate-x-1 group-hover:-translate-y-1" />
                </button>
            </div>
        </article>
    );
}