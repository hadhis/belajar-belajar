// HeroSection.tsx

const HeroSection: React.FC = () => {
    return (
        <section className="bg-linear-to-r from-emerald-800 to-green-700 text-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6 py-25 grid md:grid-cols-2 gap-14 items-center">

                {/* LEFT CONTENT */}
                <div>
                    <p className="inline-block bg-white/15 border border-white/20 px-4 py-2 rounded-full text-lg mb-6">
                        Yayasan Pondok Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung
                    </p>

                    <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-6">
                        Membentuk Generasi
                        <span className="block text-yellow-300">
                            Qur’ani, Berilmu & Berakhlak
                        </span>
                    </h1>

                    <p className="text-lg text-green-100 leading-relaxed mb-8 max-w-xl">
                        Pondok pesantren Al Ikhlas NW Bagik Payung yang mengintegrasikan pendidikan Islam,
                        ilmu pengetahuan, teknologi, dan pembinaan karakter untuk
                        mencetak generasi unggul dunia dan akhirat.
                    </p>

                    {/* BUTTON */}
                    <div className="flex flex-col sm:flex-row gap-4 mb-12">
                        <button className="bg-yellow-400 text-green-900 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition">
                            Pendaftaran Santri
                        </button>

                        <button className="border border-white px-6 py-3 rounded-xl font-semibold hover:bg-white hover:text-green-800 transition">
                            Profil Pesantren
                        </button>
                    </div>

                    {/* STATS */}
                    <div className="grid grid-cols-3 gap-6">
                        <div>
                            <h2 className="text-3xl font-bold">150+</h2>
                            <p className="text-green-100 text-sm">
                                Santri Aktif
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold">75+</h2>
                            <p className="text-green-100 text-sm">
                                Ustadz & Guru
                            </p>
                        </div>

                        <div>
                            <h2 className="text-3xl font-bold">25+</h2>
                            <p className="text-green-100 text-sm">
                                Prestasi Nasional
                            </p>
                        </div>
                    </div>
                </div>

                {/* RIGHT IMAGE */}
                <div className="relative flex justify-center">

                    {/* Background Blur */}
                    <div className="absolute inset-0 bg-yellow-300/20 blur-3xl rounded-full"></div>

                    <div className="relative bg-white p-4 rounded-3xl shadow-2xl max-w-lg w-full">

                        <img
                            src="src/assets/image/coba.webp"
                            alt="Sekolah Islam"
                            className="rounded-2xl h-100 w-full object-cover"
                        />

                        <div className="p-6 text-gray-800">
                            <h3 className="text-2xl font-bold mb-3">
                                Pontren Al Ikhlas NW Bagik Payung
                            </h3>

                            <p className="text-gray-600 leading-relaxed">
                                Mengedepankan pembelajaran Al-Qur’an, ilmu agama,
                                teknologi, dan pengembangan karakter santri dalam
                                lingkungan Islami yang nyaman dan disiplin.
                            </p>

                            <div className="mt-6 flex items-center gap-4">
                                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                    Tahfidz Qur’an
                                </div>

                                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                    Bahasa Arab
                                </div>
                                <div className="bg-green-100 text-green-700 px-4 py-2 rounded-lg text-sm font-medium">
                                    Bahasa Inggris
                                </div>
                            </div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default HeroSection;