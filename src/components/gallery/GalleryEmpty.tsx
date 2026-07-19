
import {
    ImageOff,
    RotateCcw,
    SearchX,
} from "lucide-react";

interface GalleryEmptyProps {
    searchQuery?: string;
    onReset?: () => void;
}

export default function GalleryEmpty({
    searchQuery = "",
    onReset,
}: GalleryEmptyProps) {
    const hasSearchQuery = searchQuery.trim() !== "";

    return (
        <div
            className="
                flex
                min-h-[360px]
                items-center
                justify-center
                rounded-3xl
                border
                border-dashed
                border-slate-300
                bg-white
                px-6
                py-12
                text-center
            "
        >
            <div className="mx-auto max-w-md">
                {/* Ikon */}
                <div
                    className="
                        relative
                        mx-auto
                        flex
                        h-24
                        w-24
                        items-center
                        justify-center
                        rounded-full
                        bg-emerald-50
                    "
                >
                    {hasSearchQuery ? (
                        <SearchX
                            size={42}
                            className="text-emerald-600"
                        />
                    ) : (
                        <ImageOff
                            size={42}
                            className="text-emerald-600"
                        />
                    )}

                    <div
                        className="
                            absolute
                            -right-1
                            -bottom-1
                            h-8
                            w-8
                            rounded-full
                            border-4
                            border-white
                            bg-amber-400
                        "
                    />
                </div>

                {/* Judul */}
                <h3
                    className="
                        mt-7
                        text-2xl
                        font-black
                        tracking-tight
                        text-slate-900
                    "
                >
                    {hasSearchQuery
                        ? "Foto tidak ditemukan"
                        : "Belum ada foto"}
                </h3>

                {/* Deskripsi */}
                <p
                    className="
                        mt-3
                        text-sm
                        leading-7
                        text-slate-500
                        sm:text-base
                    "
                >
                    {hasSearchQuery ? (
                        <>
                            Kami tidak menemukan foto dengan kata kunci{" "}
                            <span className="font-bold text-slate-700">
                                “{searchQuery}”
                            </span>
                            . Coba gunakan kata kunci lain atau ubah kategori
                            galeri.
                        </>
                    ) : (
                        <>
                            Belum ada dokumentasi yang tersedia pada kategori
                            ini. Silakan pilih kategori galeri lainnya.
                        </>
                    )}
                </p>

                {/* Tombol reset */}
                {onReset && (
                    <button
                        type="button"
                        onClick={onReset}
                        className="
                            mt-7
                            inline-flex
                            items-center
                            justify-center
                            gap-2
                            rounded-xl
                            bg-emerald-600
                            px-5
                            py-3
                            text-sm
                            font-bold
                            text-white
                            shadow-lg
                            shadow-emerald-200
                            transition
                            hover:-translate-y-0.5
                            hover:bg-emerald-700
                            hover:shadow-xl
                            focus:outline-none
                            focus-visible:ring-4
                            focus-visible:ring-emerald-200
                        "
                    >
                        <RotateCcw size={18} />

                        Tampilkan Semua Foto
                    </button>
                )}
            </div>
        </div>
    );
}