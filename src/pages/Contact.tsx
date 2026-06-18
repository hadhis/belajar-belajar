import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
    return (
        <section className="bg-gradient-to-b from-white to-green-50 py-20">
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="mb-12 text-center">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                        Hubungi Kami
                    </span>

                    <h2 className="mt-4 text-4xl font-bold text-green-800">
                        Kontak Yayasan
                    </h2>

                    <p className="mx-auto mt-4 max-w-2xl text-gray-600">
                        Kami siap membantu dan menjawab pertanyaan Anda terkait
                        informasi yayasan, pendidikan, maupun penerimaan peserta didik baru.
                    </p>
                </div>

                <div className="grid gap-10 lg:grid-cols-2">

                    {/* Informasi Kontak */}
                    <div className="space-y-6">

                        <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-lg">
                            <div className="rounded-2xl bg-green-100 p-4">
                                <MapPin className="text-green-700" size={28} />
                            </div>

                            <div>
                                <h3 className="font-bold text-green-800">Alamat</h3>
                                <p className="mt-2 text-gray-600">
                                    Jl. Pendidikan No. 123, Lombok Timur,
                                    Nusa Tenggara Barat
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-lg">
                            <div className="rounded-2xl bg-green-100 p-4">
                                <Phone className="text-green-700" size={28} />
                            </div>

                            <div>
                                <h3 className="font-bold text-green-800">Telepon</h3>
                                <p className="mt-2 text-gray-600">
                                    +62 812-3456-7890
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-4 rounded-3xl bg-white p-6 shadow-lg">
                            <div className="rounded-2xl bg-green-100 p-4">
                                <Mail className="text-green-700" size={28} />
                            </div>

                            <div>
                                <h3 className="font-bold text-green-800">Email</h3>
                                <p className="mt-2 text-gray-600">
                                    info@yayasanalikhlasnw.sch.id
                                </p>
                            </div>
                        </div>

                    </div>

                    {/* Form Kontak */}
                    <div className="rounded-3xl bg-white p-8 shadow-xl">
                        <form className="space-y-5">

                            <div>
                                <label className="mb-2 block font-medium text-gray-700">
                                    Nama Lengkap
                                </label>
                                <input
                                    type="text"
                                    placeholder="Masukkan nama Anda"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-gray-700">
                                    Email
                                </label>
                                <input
                                    type="email"
                                    placeholder="Masukkan email Anda"
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                                />
                            </div>

                            <div>
                                <label className="mb-2 block font-medium text-gray-700">
                                    Pesan
                                </label>
                                <textarea
                                    rows={5}
                                    placeholder="Tulis pesan Anda..."
                                    className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
                                />
                            </div>

                            <button
                                type="submit"
                                className="flex w-full items-center justify-center gap-2 rounded-xl bg-green-700 px-6 py-4 font-semibold text-white transition hover:bg-green-800"
                            >
                                <Send size={18} />
                                Kirim Pesan
                            </button>

                        </form>
                    </div>

                </div>
            </div>
        </section>
    );
}