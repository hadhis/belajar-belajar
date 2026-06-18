import {
    UserPlus,
    FileText,
    CreditCard,
    CheckCircle,
} from "lucide-react";

export default function PPDB() {
    return (
        <section className="bg-gradient-to-br from-green-800 to-emerald-700 py-20 text-white">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="text-center">
                    <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-medium">
                        Tahun Pelajaran 2026/2027
                    </span>

                    <h2 className="mt-4 text-4xl font-bold md:text-5xl">
                        Penerimaan Peserta Didik Baru
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-green-100">
                        Bergabunglah bersama Yayasan Pendidikan kami untuk mendapatkan
                        pendidikan berkualitas berbasis iman, ilmu, dan teknologi.
                    </p>
                </div>

                {/* Alur PPDB */}
                <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-4">

                    <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
                        <UserPlus size={40} />
                        <h3 className="mt-4 text-xl font-bold">
                            1. Registrasi
                        </h3>
                        <p className="mt-3 text-green-100">
                            Isi formulir pendaftaran secara online melalui website.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
                        <FileText size={40} />
                        <h3 className="mt-4 text-xl font-bold">
                            2. Upload Berkas
                        </h3>
                        <p className="mt-3 text-green-100">
                            Lengkapi dokumen persyaratan yang dibutuhkan.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
                        <CreditCard size={40} />
                        <h3 className="mt-4 text-xl font-bold">
                            3. Verifikasi
                        </h3>
                        <p className="mt-3 text-green-100">
                            Tim PPDB akan melakukan verifikasi data pendaftar.
                        </p>
                    </div>

                    <div className="rounded-3xl bg-white/10 p-8 backdrop-blur-md">
                        <CheckCircle size={40} />
                        <h3 className="mt-4 text-xl font-bold">
                            4. Diterima
                        </h3>
                        <p className="mt-3 text-green-100">
                            Pengumuman hasil seleksi dan daftar ulang peserta.
                        </p>
                    </div>

                </div>

                {/* Informasi */}
                <div className="mt-16 grid gap-8 lg:grid-cols-2">

                    <div className="rounded-3xl bg-white p-8 text-slate-800 shadow-xl">
                        <h3 className="mb-6 text-2xl font-bold text-green-800">
                            Persyaratan Pendaftaran
                        </h3>

                        <ul className="space-y-3">
                            <li>✅ Fotokopi Akta Kelahiran</li>
                            <li>✅ Fotokopi Kartu Keluarga</li>
                            <li>✅ Pas Foto 3x4</li>
                            <li>✅ Fotokopi Raport Terakhir</li>
                            <li>✅ Mengisi Formulir Pendaftaran</li>
                        </ul>
                    </div>

                    <div className="rounded-3xl bg-white p-8 text-slate-800 shadow-xl">
                        <h3 className="mb-6 text-2xl font-bold text-green-800">
                            Jadwal PPDB
                        </h3>

                        <div className="space-y-4">
                            <div className="rounded-xl bg-green-50 p-4">
                                <p className="font-semibold">
                                    Pendaftaran Gelombang 1
                                </p>
                                <p>Januari - Maret 2026</p>
                            </div>

                            <div className="rounded-xl bg-green-50 p-4">
                                <p className="font-semibold">
                                    Pendaftaran Gelombang 2
                                </p>
                                <p>April - Juni 2026</p>
                            </div>

                            <div className="rounded-xl bg-green-50 p-4">
                                <p className="font-semibold">
                                    Pengumuman
                                </p>
                                <p>Juli 2026</p>
                            </div>
                        </div>
                    </div>

                </div>

                {/* CTA */}
                <div className="mt-16 text-center">
                    <button className="rounded-2xl bg-yellow-400 px-8 py-4 font-bold text-green-900 transition hover:bg-yellow-300">
                        Daftar PPDB Sekarang
                    </button>

                    <p className="mt-4 text-sm text-green-100">
                        Hubungi panitia PPDB untuk informasi lebih lanjut.
                    </p>
                </div>

            </div>
        </section>
    );
}