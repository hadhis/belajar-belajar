
import {
    ArrowLeft,
    Newspaper,
    RefreshCcw,
    SearchX,
} from "lucide-react";

interface NewsEmptyProps {
    title?: string;
    description?: string;
    keyword?: string;
    showResetButton?: boolean;
    onReset?: () => void;
    className?: string;
}

export default function NewsEmpty({
    title = "Berita Tidak Ditemukan",
    description = "Belum ada berita yang sesuai dengan pencarian atau kategori yang dipilih.",
    keyword,
    showResetButton = true,
    onReset,
    className = "",
}: NewsEmptyProps) {
    return (
        <section
            className={`
                overflow-hidden
                rounded-3xl
                border
                border-dashed
                border-slate-300
                bg-white
                px-5
                py-14
                text-center
                shadow-sm
                sm:px-8
                sm:py-16
                ${className}
            `}
        >
            <div className="mx-auto max-w-xl">
                {/* Ikon */}
                <div className="relative mx-auto flex h-24 w-24 items-center justify-center">
                    <div className="absolute inset-0 rounded-full bg-emerald-100 blur-xl" />

                    <span className="relative flex h-20 w-20 items-center justify-center rounded-3xl bg-emerald-50 text-emerald-600 shadow-sm">
                        {keyword ? (
                            <SearchX size={34} strokeWidth={1.8} />
                        ) : (
                            <Newspaper size={34} strokeWidth={1.8} />
                        )}
                    </span>
                </div>

                {/* Konten */}
                <h2 className="mt-6 text-2xl font-bold text-slate-900 sm:text-3xl">
                    {title}
                </h2>

                <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-slate-500 sm:text-base">
                    {description}
                </p>

                {keyword && (
                    <div className="mx-auto mt-5 w-fit rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                        <p className="text-xs font-medium uppercase tracking-[0.16em] text-slate-400">
                            Kata kunci
                        </p>

                        <p className="mt-1 max-w-xs truncate text-sm font-semibold text-slate-700">
                            “{keyword}”
                        </p>
                    </div>
                )}

                {/* Saran */}
                <div className="mx-auto mt-7 max-w-md rounded-2xl bg-slate-50 p-4 text-left">
                    <p className="text-sm font-semibold text-slate-700">
                        Saran pencarian:
                    </p>

                    <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-500">
                        <li className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            Gunakan kata kunci yang lebih singkat.
                        </li>

                        <li className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            Periksa kembali penulisan kata kunci.
                        </li>

                        <li className="flex items-start gap-2">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
                            Pilih kategori berita lainnya.
                        </li>
                    </ul>
                </div>

                {/* Tombol */}
                {showResetButton && onReset && (
                    <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                        <button
                            type="button"
                            onClick={onReset}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-200"
                        >
                            <RefreshCcw size={17} />
                            Tampilkan Semua Berita
                        </button>

                        <button
                            type="button"
                            onClick={() => window.history.back()}
                            className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-700 focus:outline-none focus:ring-4 focus:ring-emerald-100"
                        >
                            <ArrowLeft size={17} />
                            Kembali
                        </button>
                    </div>
                )}
            </div>
        </section>
    );
}