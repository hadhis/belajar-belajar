
import {
    ArrowRight,
    Award,
    Mail,
    Send,
    Sparkles,
    Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";

export default function AchievementCTA() {
    return (
        <section className="relative overflow-hidden bg-slate-50 px-5 py-20 sm:px-6 sm:py-24 lg:px-8">
            {/* Dekorasi latar */}
            <div
                aria-hidden="true"
                className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-emerald-200/50 blur-3xl"
            />

            <div
                aria-hidden="true"
                className="absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-amber-200/50 blur-3xl"
            />

            <div className="relative mx-auto max-w-7xl">
                <div className="relative isolate overflow-hidden rounded-[2rem] bg-emerald-950 px-6 py-12 shadow-2xl shadow-emerald-950/20 sm:px-10 sm:py-16 lg:px-16">
                    {/* Background pattern */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-20 opacity-[0.08]"
                        style={{
                            backgroundImage:
                                "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                            backgroundSize: "28px 28px",
                        }}
                    />

                    {/* Gradient overlay */}
                    <div
                        aria-hidden="true"
                        className="absolute inset-0 -z-10 bg-linear-to-br from-emerald-950 via-emerald-900 to-green-800"
                    />

                    {/* Blur decoration */}
                    <div
                        aria-hidden="true"
                        className="absolute -left-24 -top-24 -z-10 h-72 w-72 rounded-full bg-emerald-400/20 blur-3xl"
                    />

                    <div
                        aria-hidden="true"
                        className="absolute -bottom-28 -right-20 -z-10 h-80 w-80 rounded-full bg-amber-300/15 blur-3xl"
                    />

                    <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
                        {/* Konten kiri */}
                        <div>
                            <div className="inline-flex items-center gap-2 rounded-full border border-amber-300/30 bg-amber-300/10 px-4 py-2 text-sm font-semibold text-amber-200 backdrop-blur">
                                <Sparkles className="h-4 w-4" />
                                Bersama Membangun Prestasi
                            </div>

                            <h2 className="mt-6 max-w-3xl text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl lg:text-5xl">
                                Punya Informasi Prestasi
                                <span className="mt-1 block text-amber-300">
                                    yang Belum Tercatat?
                                </span>
                            </h2>

                            <p className="mt-6 max-w-2xl text-base leading-8 text-emerald-100/80 sm:text-lg">
                                Sampaikan informasi prestasi peserta didik,
                                guru, alumni, atau unit pendidikan agar dapat
                                kami dokumentasikan dan dipublikasikan sebagai
                                inspirasi bagi keluarga besar yayasan.
                            </p>

                            <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                                <Link
                                    to="/kontak"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-amber-300 px-6 py-3.5 text-sm font-bold text-emerald-950 shadow-lg shadow-black/10 transition hover:-translate-y-0.5 hover:bg-amber-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300 focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
                                >
                                    <Send className="h-4 w-4" />
                                    Kirim Informasi Prestasi
                                </Link>

                                <Link
                                    to="/galeri"
                                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:-translate-y-0.5 hover:bg-white/15 focus:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-emerald-950"
                                >
                                    Lihat Galeri Kegiatan
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>

                        {/* Panel kanan */}
                        <div className="relative">
                            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-xl sm:p-8">
                                <div className="flex items-start gap-4">
                                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-amber-300 text-emerald-950">
                                        <Trophy className="h-7 w-7" />
                                    </div>

                                    <div>
                                        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-amber-300">
                                            Dokumentasi Prestasi
                                        </p>

                                        <h3 className="mt-2 text-xl font-bold text-white">
                                            Informasi yang Dapat Dikirim
                                        </h3>
                                    </div>
                                </div>

                                <div className="mt-7 space-y-4">
                                    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-200">
                                            <Award className="h-4 w-4" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Nama dan tingkat lomba
                                            </p>

                                            <p className="mt-1 text-sm leading-6 text-emerald-100/70">
                                                Sertakan nama kegiatan, juara,
                                                serta tingkat kompetisi.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-200">
                                            <Mail className="h-4 w-4" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Data peraih prestasi
                                            </p>

                                            <p className="mt-1 text-sm leading-6 text-emerald-100/70">
                                                Cantumkan nama peserta, unit
                                                pendidikan, tahun, dan lokasi.
                                            </p>
                                        </div>
                                    </div>

                                    <div className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4">
                                        <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-200">
                                            <Sparkles className="h-4 w-4" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Foto pendukung
                                            </p>

                                            <p className="mt-1 text-sm leading-6 text-emerald-100/70">
                                                Kirim foto kegiatan, penyerahan
                                                piala, atau dokumentasi resmi.
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Kartu dekoratif */}
                            <div className="absolute -right-4 -top-5 hidden items-center gap-3 rounded-2xl border border-white/20 bg-white px-4 py-3 shadow-xl lg:flex">
                                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                                    <Award className="h-5 w-5" />
                                </div>

                                <div>
                                    <p className="text-xs text-slate-500">
                                        Prestasi Baru
                                    </p>

                                    <p className="text-sm font-bold text-slate-900">
                                        Siap Dipublikasikan
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}