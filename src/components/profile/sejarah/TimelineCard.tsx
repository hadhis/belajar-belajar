
import { CalendarDays, type LucideIcon } from "lucide-react";

export interface TimelineCardProps {
    year: string;
    title: string;
    description: string;
    image?: string;
    imageAlt?: string;
    icon?: LucideIcon;
    position?: "left" | "right";
    index?: number;
}

export default function TimelineCard({
    year,
    title,
    description,
    image,
    imageAlt,
    icon: Icon = CalendarDays,
    position = "left",
    index = 0,
}: TimelineCardProps) {
    const isLeft = position === "left";

    return (
        <article
            className={`
                group relative w-full
                md:grid md:grid-cols-[1fr_80px_1fr]
                md:items-center
                ${isLeft ? "" : ""}
            `}
        >
            {/* Card bagian kiri */}
            <div
                className={`
                    ${isLeft
                        ? "md:col-start-1 md:pr-2"
                        : "md:col-start-3 md:pl-2"
                    }
                `}
            >
                <div
                    className={`
                        relative overflow-hidden rounded-3xl
                        border border-slate-200 bg-white
                        shadow-sm transition-all duration-500
                        hover:-translate-y-1
                        hover:border-emerald-200
                        hover:shadow-xl hover:shadow-emerald-950/10
                    `}
                >
                    {/* Nomor urutan dekoratif */}
                    <span className="pointer-events-none absolute right-5 top-2 z-10 text-7xl font-black text-slate-100 transition duration-500 group-hover:text-emerald-50">
                        {String(index + 1).padStart(2, "0")}
                    </span>

                    {/* Gambar */}
                    {image && (
                        <div className="relative h-56 overflow-hidden sm:h-64">
                            <img
                                src={image}
                                alt={imageAlt ?? title}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                            />

                            <div className="absolute inset-0 bg-linear-to-t from-slate-950/70 via-slate-950/10 to-transparent" />

                            {/* Tahun di atas gambar */}
                            <div className="absolute bottom-5 left-5">
                                <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-slate-950/50 px-4 py-2 text-sm font-bold text-white backdrop-blur-md">
                                    <CalendarDays className="h-4 w-4 text-emerald-300" />
                                    {year}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Konten */}
                    <div className="relative p-6 sm:p-8">
                        {!image && (
                            <span className="mb-5 inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-sm font-bold text-emerald-700 ring-1 ring-emerald-100">
                                <CalendarDays className="h-4 w-4" />
                                {year}
                            </span>
                        )}

                        <div className="relative z-10">
                            <h3 className="text-xl font-extrabold leading-snug text-slate-900 sm:text-2xl">
                                {title}
                            </h3>

                            <div className="mt-4 h-1 w-14 rounded-full bg-linear-to-r from-emerald-600 to-lime-400 transition-all duration-500 group-hover:w-24" />

                            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
                                {description}
                            </p>
                        </div>
                    </div>

                    {/* Garis aksen bawah */}
                    <div className="h-1 w-full bg-linear-to-r from-emerald-700 via-emerald-500 to-lime-400" />
                </div>
            </div>

            {/* Titik tengah timeline desktop */}
            <div className="relative hidden h-full items-center justify-center md:col-start-2 md:row-start-1 md:flex">
                <div className="relative z-20 flex h-14 w-14 items-center justify-center rounded-full border-4 border-slate-50 bg-emerald-600 text-white shadow-lg shadow-emerald-900/20 transition duration-500 group-hover:scale-110 group-hover:bg-emerald-500">
                    <Icon className="h-6 w-6" />
                </div>

                {/* Garis horizontal menuju card */}
                <div
                    className={`
                        absolute top-1/2 h-0.5 w-10
                        -translate-y-1/2 bg-emerald-300
                        ${isLeft
                            ? "right-[calc(50%+28px)]"
                            : "left-[calc(50%+28px)]"
                        }
                    `}
                />
            </div>

            {/* Tampilan titik timeline mobile */}
            <div className="absolute -left-1 top-8 z-20 flex h-11 w-11 items-center justify-center rounded-full border-4 border-slate-50 bg-emerald-600 text-white shadow-md md:hidden">
                <Icon className="h-5 w-5" />
            </div>
        </article>
    );
}