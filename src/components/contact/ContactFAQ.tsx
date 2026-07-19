
import {
    ChevronDown,
    HelpCircle,
    MessageCircle,
    Search,
} from "lucide-react";
import { useMemo, useState } from "react";

interface FAQItem {
    id: number;
    question: string;
    answer: string;
    category: string;
}

const faqItems: FAQItem[] = [
    {
        id: 1,
        category: "Informasi Umum",
        question:
            "Bagaimana cara memperoleh informasi tentang yayasan?",
        answer:
            "Anda dapat melihat informasi melalui website resmi, menghubungi admin melalui WhatsApp, mengirim pesan melalui formulir kontak, atau datang langsung ke kantor yayasan pada jam pelayanan.",
    },
    {
        id: 2,
        category: "Penerimaan Siswa",
        question:
            "Bagaimana cara mendaftar sebagai peserta didik baru?",
        answer:
            "Pendaftaran dapat dilakukan melalui halaman PPDB pada website atau dengan menghubungi panitia penerimaan peserta didik baru di unit pendidikan yang dipilih.",
    },
    {
        id: 3,
        category: "Penerimaan Siswa",
        question:
            "Apakah yayasan menerima siswa pindahan?",
        answer:
            "Penerimaan siswa pindahan menyesuaikan ketersediaan kuota, jenjang pendidikan, dan kelengkapan dokumen. Silakan menghubungi unit pendidikan tujuan untuk memperoleh informasi lebih lanjut.",
    },
    {
        id: 4,
        category: "Unit Pendidikan",
        question:
            "Unit pendidikan apa saja yang dikelola oleh yayasan?",
        answer:
            "Yayasan mengelola beberapa unit pendidikan, antara lain RA, MI, MTs, MA, SMK, dan Pondok Pesantren. Informasi lengkap setiap unit tersedia pada menu Unit Pendidikan.",
    },
    {
        id: 5,
        category: "Administrasi",
        question:
            "Dokumen apa saja yang diperlukan untuk keperluan administrasi?",
        answer:
            "Dokumen yang diperlukan bergantung pada jenis pelayanan. Umumnya berupa kartu keluarga, akta kelahiran, kartu identitas, pasfoto, dan dokumen pendidikan sebelumnya.",
    },
    {
        id: 6,
        category: "Kunjungan",
        question:
            "Apakah saya perlu membuat janji sebelum berkunjung?",
        answer:
            "Sebaiknya Anda menghubungi petugas terlebih dahulu, terutama jika ingin bertemu dengan pimpinan yayasan, kepala unit, atau bagian administrasi tertentu.",
    },
    {
        id: 7,
        category: "Kunjungan",
        question:
            "Bagaimana cara menemukan lokasi yayasan?",
        answer:
            "Anda dapat menggunakan peta yang tersedia pada halaman kontak. Tekan tombol Buka di Google Maps untuk mendapatkan petunjuk arah dari lokasi Anda.",
    },
    {
        id: 8,
        category: "Kerja Sama",
        question:
            "Bagaimana cara mengajukan kerja sama dengan yayasan?",
        answer:
            "Silakan mengirimkan surat atau proposal kerja sama melalui email resmi yayasan. Anda juga dapat menghubungi bagian administrasi untuk memperoleh petunjuk lebih lanjut.",
    },
    {
        id: 9,
        category: "Pengaduan",
        question:
            "Bagaimana cara menyampaikan kritik, saran, atau pengaduan?",
        answer:
            "Gunakan formulir kontak dan pilih subjek Kritik dan Saran. Jelaskan informasi secara jelas agar pesan dapat diteruskan kepada pihak yang sesuai.",
    },
    {
        id: 10,
        category: "Media Sosial",
        question:
            "Bagaimana mengetahui akun media sosial resmi yayasan?",
        answer:
            "Daftar akun media sosial resmi tersedia pada bagian Media Sosial di halaman ini. Pastikan nama akun dan informasi kontak sesuai sebelum melakukan komunikasi.",
    },
];

const categories = [
    "Semua",
    ...Array.from(
        new Set(faqItems.map((item) => item.category)),
    ),
];

export default function ContactFAQ() {
    const [activeId, setActiveId] = useState<number | null>(1);
    const [activeCategory, setActiveCategory] =
        useState("Semua");
    const [searchQuery, setSearchQuery] = useState("");

    const filteredItems = useMemo(() => {
        const normalizedQuery = searchQuery
            .trim()
            .toLowerCase();

        return faqItems.filter((item) => {
            const categoryMatches =
                activeCategory === "Semua" ||
                item.category === activeCategory;

            const searchMatches =
                !normalizedQuery ||
                item.question
                    .toLowerCase()
                    .includes(normalizedQuery) ||
                item.answer
                    .toLowerCase()
                    .includes(normalizedQuery) ||
                item.category
                    .toLowerCase()
                    .includes(normalizedQuery);

            return categoryMatches && searchMatches;
        });
    }, [activeCategory, searchQuery]);

    const toggleFAQ = (id: number) => {
        setActiveId((currentId) =>
            currentId === id ? null : id,
        );
    };

    return (
        <section
            id="pertanyaan-umum"
            className="relative overflow-hidden bg-white py-16 sm:py-20 lg:py-24"
        >
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-32 top-20 h-72 w-72 rounded-full bg-green-100/70 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-32 bottom-0 h-80 w-80 rounded-full bg-emerald-100/70 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                {/* Judul section */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="inline-flex items-center gap-2 rounded-full border border-green-200 bg-green-50 px-4 py-2 text-sm font-semibold text-green-700">
                        <HelpCircle size={17} />
                        Pertanyaan Umum
                    </span>

                    <h2 className="mt-5 text-3xl font-black tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">
                        Pertanyaan yang Sering
                        <span className="block text-green-700">
                            Ditanyakan
                        </span>
                    </h2>

                    <p className="mt-5 text-base leading-7 text-slate-600 sm:text-lg">
                        Temukan jawaban mengenai yayasan, unit
                        pendidikan, pendaftaran, pelayanan, dan
                        informasi lainnya.
                    </p>
                </div>

                <div className="mt-12 grid gap-8 lg:grid-cols-[0.7fr_1.3fr]">
                    {/* Panel kiri */}
                    <aside className="h-fit rounded-[2rem] bg-linear-to-br from-green-950 via-green-800 to-emerald-700 p-7 text-white shadow-xl sm:p-9 lg:sticky lg:top-28">
                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/15 backdrop-blur-sm">
                            <HelpCircle size={26} />
                        </div>

                        <p className="mt-6 text-sm font-bold uppercase tracking-[0.18em] text-green-200">
                            Pusat Bantuan
                        </p>

                        <h3 className="mt-3 text-3xl font-black leading-tight">
                            Cari Jawaban dengan Mudah
                        </h3>

                        <p className="mt-4 text-sm leading-7 text-green-50">
                            Gunakan kolom pencarian atau pilih
                            kategori untuk menemukan pertanyaan
                            yang sesuai dengan kebutuhan Anda.
                        </p>

                        <div className="mt-8">
                            <label
                                htmlFor="faq-search"
                                className="mb-2 block text-sm font-bold"
                            >
                                Cari pertanyaan
                            </label>

                            <div className="relative">
                                <Search
                                    size={19}
                                    className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-green-200"
                                />

                                <input
                                    id="faq-search"
                                    type="search"
                                    value={searchQuery}
                                    onChange={(event) =>
                                        setSearchQuery(
                                            event.target.value,
                                        )
                                    }
                                    placeholder="Contoh: pendaftaran"
                                    className="min-h-13 w-full rounded-2xl border border-white/20 bg-white/10 py-3 pl-12 pr-4 text-sm text-white outline-none backdrop-blur-sm placeholder:text-green-100/70 focus:border-white/50 focus:ring-4 focus:ring-white/10"
                                />
                            </div>
                        </div>

                        <div className="mt-8">
                            <p className="mb-3 text-sm font-bold">
                                Pilih kategori
                            </p>

                            <div className="flex flex-wrap gap-2">
                                {categories.map((category) => {
                                    const isActive =
                                        activeCategory ===
                                        category;

                                    return (
                                        <button
                                            key={category}
                                            type="button"
                                            onClick={() =>
                                                setActiveCategory(
                                                    category,
                                                )
                                            }
                                            className={`rounded-full px-4 py-2 text-sm font-semibold transition ${isActive
                                                    ? "bg-white text-green-800"
                                                    : "border border-white/20 bg-white/10 text-white hover:bg-white/20"
                                                }`}
                                        >
                                            {category}
                                        </button>
                                    );
                                })}
                            </div>
                        </div>

                        <div className="mt-8 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                            <p className="font-bold">
                                Belum menemukan jawaban?
                            </p>

                            <p className="mt-2 text-sm leading-6 text-green-50">
                                Hubungi admin untuk memperoleh
                                informasi yang lebih lengkap.
                            </p>

                            <a
                                href="https://wa.me/6281234567890"
                                target="_blank"
                                rel="noreferrer"
                                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-4 py-3 text-sm font-bold text-green-800 transition hover:bg-green-50"
                            >
                                <MessageCircle size={18} />
                                Hubungi Admin
                            </a>
                        </div>
                    </aside>

                    {/* Daftar FAQ */}
                    <div>
                        <div className="mb-5 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-bold text-green-700">
                                    Daftar Pertanyaan
                                </p>

                                <h3 className="mt-1 text-2xl font-black text-slate-900">
                                    {filteredItems.length} pertanyaan
                                    ditemukan
                                </h3>
                            </div>

                            {searchQuery && (
                                <button
                                    type="button"
                                    onClick={() =>
                                        setSearchQuery("")
                                    }
                                    className="w-fit text-sm font-bold text-green-700 hover:text-green-800"
                                >
                                    Hapus pencarian
                                </button>
                            )}
                        </div>

                        {filteredItems.length > 0 ? (
                            <div className="space-y-4">
                                {filteredItems.map((item) => {
                                    const isOpen =
                                        activeId === item.id;

                                    return (
                                        <article
                                            key={item.id}
                                            className={`overflow-hidden rounded-3xl border bg-white transition ${isOpen
                                                    ? "border-green-300 shadow-lg shadow-green-100/60"
                                                    : "border-slate-200 shadow-sm hover:border-green-200"
                                                }`}
                                        >
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    toggleFAQ(
                                                        item.id,
                                                    )
                                                }
                                                aria-expanded={
                                                    isOpen
                                                }
                                                aria-controls={`faq-answer-${item.id}`}
                                                className="flex w-full items-start justify-between gap-4 p-5 text-left sm:p-6"
                                            >
                                                <div className="flex items-start gap-4">
                                                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-green-50 text-sm font-black text-green-700">
                                                        {String(
                                                            item.id,
                                                        ).padStart(
                                                            2,
                                                            "0",
                                                        )}
                                                    </span>

                                                    <div>
                                                        <span className="inline-flex rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-500">
                                                            {
                                                                item.category
                                                            }
                                                        </span>

                                                        <h4 className="mt-3 text-base font-black leading-7 text-slate-900 sm:text-lg">
                                                            {
                                                                item.question
                                                            }
                                                        </h4>
                                                    </div>
                                                </div>

                                                <span
                                                    className={`mt-1 flex h-10 w-10 shrink-0 items-center justify-center rounded-full transition ${isOpen
                                                            ? "bg-green-700 text-white"
                                                            : "bg-slate-100 text-slate-600"
                                                        }`}
                                                >
                                                    <ChevronDown
                                                        size={
                                                            20
                                                        }
                                                        className={`transition-transform duration-300 ${isOpen
                                                                ? "rotate-180"
                                                                : ""
                                                            }`}
                                                    />
                                                </span>
                                            </button>

                                            <div
                                                id={`faq-answer-${item.id}`}
                                                className={`grid transition-all duration-300 ${isOpen
                                                        ? "grid-rows-[1fr]"
                                                        : "grid-rows-[0fr]"
                                                    }`}
                                            >
                                                <div className="overflow-hidden">
                                                    <div className="border-t border-slate-100 px-5 pb-6 pt-5 sm:px-6">
                                                        <p className="pl-14 text-sm leading-7 text-slate-600">
                                                            {
                                                                item.answer
                                                            }
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </article>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="rounded-[2rem] border border-dashed border-slate-300 bg-slate-50 p-8 text-center sm:p-12">
                                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-green-100 text-green-700">
                                    <Search size={28} />
                                </div>

                                <h3 className="mt-5 text-xl font-black text-slate-900">
                                    Pertanyaan tidak ditemukan
                                </h3>

                                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-600">
                                    Coba gunakan kata pencarian
                                    yang berbeda atau pilih kategori
                                    Semua.
                                </p>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setSearchQuery("");
                                        setActiveCategory(
                                            "Semua",
                                        );
                                    }}
                                    className="mt-6 rounded-2xl bg-green-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-green-800"
                                >
                                    Tampilkan Semua
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
