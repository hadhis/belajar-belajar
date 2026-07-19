
import { useEffect } from "react";
import {
    CalendarDays,
    Camera,
    ChevronLeft,
    ChevronRight,
    Info,
    X,
} from "lucide-react";
import type { GalleryItem } from "../../types/galleryTypes";

interface GalleryModalProps {
    item: GalleryItem | null;
    items: GalleryItem[];
    isOpen: boolean;
    onClose: () => void;
    onPrevious: () => void;
    onNext: () => void;
}

const categoryLabels: Record<string, string> = {
    yayasan: "Kegiatan Yayasan",
    pendidikan: "Pendidikan",
    keagamaan: "Keagamaan",
    prestasi: "Prestasi",
    santri: "Kegiatan Santri",
    fasilitas: "Fasilitas",
};

export default function GalleryModal({
    item,
    items,
    isOpen,
    onClose,
    onPrevious,
    onNext,
}: GalleryModalProps) {
    const currentIndex = item
        ? items.findIndex((galleryItem) => galleryItem.id === item.id)
        : -1;

    const categoryLabel = item
        ? categoryLabels[item.category] ?? item.category
        : "";

    const hasMultipleItems = items.length > 1;

    useEffect(() => {
        if (!isOpen) {
            return;
        }

        const previousOverflow = document.body.style.overflow;

        document.body.style.overflow = "hidden";

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") {
                onClose();
            }

            if (event.key === "ArrowLeft" && hasMultipleItems) {
                onPrevious();
            }

            if (event.key === "ArrowRight" && hasMultipleItems) {
                onNext();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, [
        isOpen,
        hasMultipleItems,
        onClose,
        onPrevious,
        onNext,
    ]);

    if (!isOpen || !item) {
        return null;
    }

    return (
        <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="gallery-modal-title"
            className="
                fixed
                inset-0
                z-[100]
                flex
                items-center
                justify-center
                bg-slate-950/90
                p-3
                backdrop-blur-md
                sm:p-6
            "
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onClose();
                }
            }}
        >
            <div
                className="
                    relative
                    flex
                    max-h-[95vh]
                    w-full
                    max-w-7xl
                    flex-col
                    overflow-hidden
                    rounded-3xl
                    border
                    border-white/10
                    bg-slate-950
                    shadow-2xl
                    lg:grid
                    lg:grid-cols-[minmax(0,1fr)_380px]
                "
            >
                {/* Bagian gambar */}
                <div
                    className="
                        relative
                        flex
                        min-h-0
                        items-center
                        justify-center
                        overflow-hidden
                        bg-black
                    "
                >
                    <img
                        src={item.image}
                        alt={item.title}
                        className="
                            max-h-[62vh]
                            w-full
                            object-contain
                            lg:h-[85vh]
                            lg:max-h-none
                        "
                        onError={(event) => {
                            event.currentTarget.src =
                                "/images/gallery/gallery-placeholder.jpg";
                        }}
                    />

                    {/* Lapisan gradasi */}
                    <div
                        className="
                            pointer-events-none
                            absolute
                            inset-x-0
                            bottom-0
                            h-32
                            bg-linear-to-t
                            from-black/70
                            to-transparent
                            lg:hidden
                        "
                    />

                    {/* Nomor foto */}
                    {currentIndex >= 0 && (
                        <div
                            className="
                                absolute
                                top-4
                                left-4
                                rounded-full
                                border
                                border-white/15
                                bg-black/40
                                px-3
                                py-1.5
                                text-xs
                                font-semibold
                                text-white
                                backdrop-blur-md
                            "
                        >
                            {currentIndex + 1} dari {items.length}
                        </div>
                    )}

                    {/* Tombol sebelumnya */}
                    {hasMultipleItems && (
                        <button
                            type="button"
                            onClick={onPrevious}
                            aria-label="Foto sebelumnya"
                            className="
                                absolute
                                top-1/2
                                left-3
                                flex
                                h-11
                                w-11
                                -translate-y-1/2
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-white/20
                                bg-black/40
                                text-white
                                backdrop-blur-md
                                transition
                                hover:scale-105
                                hover:bg-white
                                hover:text-slate-900
                                focus:outline-none
                                focus-visible:ring-4
                                focus-visible:ring-white/30
                                sm:left-5
                                sm:h-12
                                sm:w-12
                            "
                        >
                            <ChevronLeft size={24} />
                        </button>
                    )}

                    {/* Tombol selanjutnya */}
                    {hasMultipleItems && (
                        <button
                            type="button"
                            onClick={onNext}
                            aria-label="Foto selanjutnya"
                            className="
                                absolute
                                top-1/2
                                right-3
                                flex
                                h-11
                                w-11
                                -translate-y-1/2
                                items-center
                                justify-center
                                rounded-full
                                border
                                border-white/20
                                bg-black/40
                                text-white
                                backdrop-blur-md
                                transition
                                hover:scale-105
                                hover:bg-white
                                hover:text-slate-900
                                focus:outline-none
                                focus-visible:ring-4
                                focus-visible:ring-white/30
                                sm:right-5
                                sm:h-12
                                sm:w-12
                            "
                        >
                            <ChevronRight size={24} />
                        </button>
                    )}
                </div>

                {/* Bagian informasi */}
                <aside
                    className="
                        relative
                        overflow-y-auto
                        bg-white
                        p-5
                        sm:p-7
                        lg:max-h-[85vh]
                        lg:p-8
                    "
                >
                    {/* Tombol tutup */}
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Tutup galeri"
                        className="
                            absolute
                            top-4
                            right-4
                            flex
                            h-10
                            w-10
                            items-center
                            justify-center
                            rounded-full
                            bg-slate-100
                            text-slate-600
                            transition
                            hover:bg-red-50
                            hover:text-red-600
                            focus:outline-none
                            focus-visible:ring-4
                            focus-visible:ring-red-100
                        "
                    >
                        <X size={20} />
                    </button>

                    {/* Kategori */}
                    <div className="pr-12">
                        <span
                            className="
                                inline-flex
                                items-center
                                gap-2
                                rounded-full
                                bg-emerald-50
                                px-3
                                py-1.5
                                text-xs
                                font-bold
                                text-emerald-700
                            "
                        >
                            <Camera size={14} />

                            {categoryLabel}
                        </span>
                    </div>

                    {/* Judul */}
                    <h2
                        id="gallery-modal-title"
                        className="
                            mt-5
                            text-2xl
                            font-black
                            leading-tight
                            text-slate-900
                            sm:text-3xl
                        "
                    >
                        {item.title}
                    </h2>

                    {/* Tanggal */}
                    <div
                        className="
                            mt-4
                            flex
                            items-center
                            gap-2
                            text-sm
                            font-medium
                            text-slate-500
                        "
                    >
                        <CalendarDays
                            size={18}
                            className="text-emerald-600"
                        />

                        <span>{item.date}</span>
                    </div>

                    {/* Garis pembatas */}
                    <div className="my-6 h-px bg-slate-200" />

                    {/* Deskripsi */}
                    <div>
                        <div
                            className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-bold
                                text-slate-900
                            "
                        >
                            <Info
                                size={18}
                                className="text-emerald-600"
                            />

                            Informasi Foto
                        </div>

                        <p
                            className="
                                mt-3
                                text-sm
                                leading-7
                                text-slate-600
                                sm:text-base
                            "
                        >
                            {item.description ||
                                "Dokumentasi kegiatan Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung."}
                        </p>
                    </div>

                    {/* Petunjuk keyboard */}
                    <div
                        className="
                            mt-8
                            rounded-2xl
                            border
                            border-slate-200
                            bg-slate-50
                            p-4
                        "
                    >
                        <p className="text-xs font-bold text-slate-700">
                            Navigasi galeri
                        </p>

                        <div
                            className="
                                mt-3
                                flex
                                flex-wrap
                                items-center
                                gap-2
                                text-xs
                                text-slate-500
                            "
                        >
                            <span
                                className="
                                    rounded-lg
                                    border
                                    border-slate-200
                                    bg-white
                                    px-2
                                    py-1
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                ←
                            </span>

                            <span
                                className="
                                    rounded-lg
                                    border
                                    border-slate-200
                                    bg-white
                                    px-2
                                    py-1
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                →
                            </span>

                            <span>Ganti foto</span>

                            <span
                                className="
                                    ml-2
                                    rounded-lg
                                    border
                                    border-slate-200
                                    bg-white
                                    px-2
                                    py-1
                                    font-semibold
                                    text-slate-700
                                "
                            >
                                Esc
                            </span>

                            <span>Tutup</span>
                        </div>
                    </div>

                    {/* Navigasi bawah */}
                    {hasMultipleItems && (
                        <div
                            className="
                                mt-8
                                grid
                                grid-cols-2
                                gap-3
                            "
                        >
                            <button
                                type="button"
                                onClick={onPrevious}
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    border
                                    border-slate-200
                                    px-4
                                    py-3
                                    text-sm
                                    font-bold
                                    text-slate-700
                                    transition
                                    hover:border-emerald-300
                                    hover:bg-emerald-50
                                    hover:text-emerald-700
                                "
                            >
                                <ChevronLeft size={18} />

                                Sebelumnya
                            </button>

                            <button
                                type="button"
                                onClick={onNext}
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-emerald-600
                                    px-4
                                    py-3
                                    text-sm
                                    font-bold
                                    text-white
                                    transition
                                    hover:bg-emerald-700
                                "
                            >
                                Selanjutnya

                                <ChevronRight size={18} />
                            </button>
                        </div>
                    )}
                </aside>
            </div>
        </div>
    );
}
