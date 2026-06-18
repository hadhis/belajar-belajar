export default function HeroSection() {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-emerald-800 to-green-700 text-white">
            {/* Decorative Shapes */}
            <div className="absolute -top-20 -left-20 h-72 w-72 rounded-full bg-green-400/20 blur-3xl"></div>
            <div className="absolute -bottom-20 -right-20 h-72 w-72 rounded-full bg-emerald-300/20 blur-3xl"></div>

            <div className="container mx-auto px-6 py-20 lg:px-12">
                <div className="grid items-center gap-12 lg:grid-cols-2">

                    {/* Content */}
                    <div>
                        <span className="inline-flex items-center rounded-full bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur-sm">
                            Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung
                        </span>

                        <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl lg:text-6xl">
                            Membentuk Generasi
                            <span className="block text-yellow-300">
                                Nahdatul Wathan yang Pro Pancor
                            </span>
                        </h1>

                        <p className="mt-6 max-w-xl text-lg leading-relaxed text-green-100">
                            Menyelenggarakan pendidikan yang unggul dengan memadukan
                            nilai-nilai keislaman, teknologi, dan karakter untuk
                            mempersiapkan generasi masa depan yang kompeten dan berakhlak.
                        </p>

                        {/* Buttons */}
                        <div className="mt-8 flex flex-wrap gap-4">
                            <button className="rounded-xl bg-yellow-400 px-6 py-3 font-semibold text-green-900 transition hover:bg-yellow-300">
                                PPDB Online
                            </button>

                            <button className="rounded-xl border border-white/30 px-6 py-3 font-semibold backdrop-blur-sm hover:bg-white/10">
                                Profil Yayasan
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="mt-12 grid grid-cols-3 gap-6">
                            <div>
                                <h3 className="text-3xl font-bold">1500+</h3>
                                <p className="text-green-100">Peserta Didik</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">50+</h3>
                                <p className="text-green-100">Guru & Ustadz</p>
                            </div>

                            <div>
                                <h3 className="text-3xl font-bold">1.980+</h3>
                                <p className="text-green-100">Alumni</p>
                            </div>
                        </div>
                    </div>

                    {/* Image */}
                    <div className="relative">
                        <img
                            src="src/assets/images/siswa1.jpeg"
                            alt="Kegiatan Yayasan"
                            className="rounded-3xl border border-white/20 shadow-2xl"
                        />

                        {/* Floating Card */}
                        <div className="absolute -bottom-5 -left-5 rounded-2xl bg-white p-5 shadow-xl">
                            <h3 className="font-bold text-green-800">
                                Pendidikan Berkualitas
                            </h3>
                            <p className="text-sm text-gray-600">
                                Berbasis Akhlak dan Teknologi
                            </p>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute -top-5 -right-5 rounded-2xl bg-yellow-400 px-5 py-4 text-center shadow-xl">
                            <h3 className="text-2xl font-bold text-green-900">100%</h3>
                            <p className="text-sm text-green-800">
                                Pembinaan Karakter
                            </p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}