
import {
    CalendarDays,
    Camera,
    Maximize2,
} from "lucide-react";
import type { GalleryItem } from "../../types/galleryTypes";

interface GalleryCardProps {
    item: GalleryItem;
    index: number;
    compact?: boolean;
    onClick: () => void;
}

const categoryLabels: Record<string, string> = {
    yayasan: "Kegiatan Yayasan",
    pendidikan: "Pendidikan",
    keagamaan: "Keagamaan",
    prestasi: "Prestasi",
    santri: "Kegiatan Santri",
    fasilitas: "Fasilitas",
};

export default function GalleryCard({
    item,
    index,
    compact = false,
    onClick,
}: GalleryCardProps) {
    const categoryLabel =
        categoryLabels[item.category] ?? item.category;

    return (
        <article
            className={`
                group
                relative
                overflow-hidden
                border
                border-slate-200
                bg-white
                shadow-sm
                transition
                duration-300
                hover:-translate-y-1
                hover:border-emerald-200
                hover:shadow-xl
                hover:shadow-slate-200/70
                ${compact
                    ? "rounded-2xl"
                    : "rounded-3xl"
                }
            `}
            style={{
                animationDelay: `${index * 60}ms`,
            }}
        >
            <button
                type="button"
                onClick={onClick}
                aria-label={`Buka foto ${item.title}`}
                className="
                    block
                    w-full
                    text-left
                    focus:outline-none
                    focus-visible:ring-4
                    focus-visible:ring-emerald-200
                "
            >
                {/* Gambar */}
                <div
                    className={`
                        relative
                        overflow-hidden
                        bg-slate-100
                        ${compact
                            ? "aspect-square"
                            : "aspect-[4/3]"
                        }
                    `}
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        loading="lazy"
                        className="
                            h-full
                            w-full
                            object-cover
                            transition
                            duration-700
                            group-hover:scale-110
                        "
                        onError={(event) => {
                            event.currentTarget.src =
                                "/images/gallery/gallery-placeholder.jpg";
                        }}
                    />

                    {/* Lapisan gelap saat hover */}
                    <div
                        className="
                            absolute
                            inset-0
                            bg-linear-to-t
                            from-slate-950/75
                            via-slate-900/10
                            to-transparent
                            opacity-80
                            transition
                            duration-300
                            group-hover:opacity-100
                        "
                    />

                    {/* Kategori */}
                    <div className="absolute top-3 left-3">
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-1.5
                                rounded-full
                                border
                                border-white/20
                                bg-slate-950/40
                                px-3
                                py-1.5
                                text-xs
                                font-semibold
                                text-white
                                backdrop-blur-md
                            "
                        >
                            <Camera size={13} />

                            {categoryLabel}
                        </span>
                    </div>

                    {/* Tombol perbesar */}
                    <div
                        className="
                            absolute
                            top-3
                            right-3
                            flex
                            h-10
                            w-10
                            scale-90
                            items-center
                            justify-center
                            rounded-full
                            border
                            border-white/20
                            bg-white/15
                            text-white
                            opacity-0
                            backdrop-blur-md
                            transition
                            duration-300
                            group-hover:scale-100
                            group-hover:opacity-100
                        "
                    >
                        <Maximize2 size={18} />
                    </div>

                    {/* Informasi pada mode compact */}
                    {compact && (
                        <div className="absolute right-0 bottom-0 left-0 p-3">
                            <h3
                                className="
                                    line-clamp-2
                                    text-sm
                                    font-bold
                                    leading-5
                                    text-white
                                "
                            >
                                {item.title}
                            </h3>

                            <div
                                className="
                                    mt-1.5
                                    flex
                                    items-center
                                    gap-1.5
                                    text-xs
                                    text-slate-200
                                "
                            >
                                <CalendarDays size={13} />

                                <span>{item.date}</span>
                            </div>
                        </div>
                    )}
                </div>

                {/* Informasi untuk tampilan normal */}
                {!compact && (
                    <div className="p-5">
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                text-xs
                                font-medium
                                text-slate-500
                            "
                        >
                            <CalendarDays
                                size={15}
                                className="text-emerald-600"
                            />

                            <span>{item.date}</span>
                        </div>

                        <h3
                            className="
                                mt-3
                                line-clamp-2
                                text-lg
                                font-bold
                                leading-7
                                text-slate-900
                                transition
                                group-hover:text-emerald-700
                            "
                        >
                            {item.title}
                        </h3>

                        {item.description && (
                            <p
                                className="
                                    mt-2
                                    line-clamp-2
                                    text-sm
                                    leading-6
                                    text-slate-500
                                "
                            >
                                {item.description}
                            </p>
                        )}

                        <div
                            className="
                                mt-4
                                flex
                                items-center
                                justify-between
                                border-t
                                border-slate-100
                                pt-4
                            "
                        >
                            <span
                                className="
                                    text-sm
                                    font-semibold
                                    text-emerald-700
                                "
                            >
                                Lihat Foto
                            </span>

                            <span
                                className="
                                    flex
                                    h-9
                                    w-9
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-emerald-50
                                    text-emerald-700
                                    transition
                                    group-hover:bg-emerald-600
                                    group-hover:text-white
                                "
                            >
                                <Maximize2 size={16} />
                            </span>
                        </div>
                    </div>
                )}
            </button>
        </article>
    );
}
