// HistoryPage.tsx

import Navbar from "../navbar/Navbar";

const HistoryPage: React.FC = () => {
    return (
        <div className="bg-gray-50 min-h-screen">

            {/* Navbar */}
            <Navbar />

            {/* HERO */}
            <section className="bg-linear-to-r from-green-800 to-emerald-700 text-white py-24">
                <div className="max-w-7xl mx-auto px-6 text-center">

                    <p className="inline-block bg-white/15 px-4 py-2 rounded-full text-sm mb-6">
                        Sejarah Pondok Pesantren
                    </p>

                    <h1 className="text-5xl md:text-6xl font-bold mb-6">
                        Perjalanan Pondok Pesantren
                    </h1>

                    <p className="text-lg text-green-100 max-w-3xl mx-auto leading-relaxed">
                        Mengenal sejarah berdirinya pondok pesantren
                        dalam membangun pendidikan Islam yang modern,
                        berakhlak, dan berlandaskan Al-Qur’an.
                    </p>

                </div>
            </section>

            {/* SEJARAH */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">

                    {/* IMAGE */}
                    <div>
                        <img
                            src="https://images.unsplash.com/photo-1509062522246-3755977927d7"
                            alt="Sejarah Pondok Pesantren"
                            className="rounded-3xl shadow-2xl h-110 w-full object-cover"
                        />
                    </div>

                    {/* CONTENT */}
                    <div>

                        <p className="text-green-700 font-semibold mb-3">
                            Awal Berdiri
                        </p>

                        <h2 className="text-4xl font-bold text-gray-800 mb-6 leading-tight">
                            Pondok Pesantren yang Tumbuh Bersama Umat
                        </h2>

                        <p className="text-gray-600 leading-relaxed mb-6">
                            Pondok pesantren ini didirikan dengan semangat
                            dakwah dan pendidikan Islam untuk membentuk
                            generasi yang berilmu, berakhlak, dan cinta Al-Qur’an.
                        </p>

                        <p className="text-gray-600 leading-relaxed mb-6">
                            Berawal dari pengajian sederhana di lingkungan masyarakat,
                            pondok pesantren berkembang menjadi lembaga pendidikan
                            Islam modern yang memadukan ilmu agama, pendidikan umum,
                            dan teknologi.
                        </p>

                        <p className="text-gray-600 leading-relaxed">
                            Hingga saat ini, pondok pesantren terus berkomitmen
                            memberikan pendidikan terbaik bagi para santri
                            untuk menghadapi tantangan zaman dengan tetap
                            berpegang teguh pada nilai-nilai Islam.
                        </p>

                    </div>

                </div>
            </section>

            {/* TIMELINE */}
            <section className="py-24 bg-white">
                <div className="max-w-5xl mx-auto px-6">

                    <div className="text-center mb-16">

                        <p className="text-green-700 font-semibold">
                            Perjalanan Kami
                        </p>

                        <h2 className="text-4xl font-bold text-gray-800 mt-4">
                            Timeline Sejarah Pondok Pesantren
                        </h2>

                    </div>

                    <div className="space-y-10">

                        {/* ITEM */}
                        <div className="flex gap-6">

                            <div className="flex flex-col items-center">
                                <div className="w-5 h-5 bg-green-700 rounded-full"></div>
                                <div className="w-1 h-full bg-green-200"></div>
                            </div>

                            <div className="pb-10">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                    2005 — Awal Berdiri
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    Pondok pesantren didirikan sebagai tempat
                                    pembelajaran Al-Qur’an dan pendidikan Islam dasar.
                                </p>
                            </div>

                        </div>

                        {/* ITEM */}
                        <div className="flex gap-6">

                            <div className="flex flex-col items-center">
                                <div className="w-5 h-5 bg-green-700 rounded-full"></div>
                                <div className="w-1 h-full bg-green-200"></div>
                            </div>

                            <div className="pb-10">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                    2010 — Pengembangan Pendidikan
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    Mulai mengembangkan sistem pendidikan modern
                                    dengan kurikulum agama dan umum.
                                </p>
                            </div>

                        </div>

                        {/* ITEM */}
                        <div className="flex gap-6">

                            <div className="flex flex-col items-center">
                                <div className="w-5 h-5 bg-green-700 rounded-full"></div>
                                <div className="w-1 h-full bg-green-200"></div>
                            </div>

                            <div className="pb-10">
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                    2018 — Digitalisasi Pendidikan
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    Pondok pesantren mulai mengintegrasikan
                                    teknologi dan pembelajaran digital.
                                </p>
                            </div>

                        </div>

                        {/* ITEM */}
                        <div className="flex gap-6">

                            <div className="flex flex-col items-center">
                                <div className="w-5 h-5 bg-green-700 rounded-full"></div>
                            </div>

                            <div>
                                <h3 className="text-2xl font-bold text-gray-800 mb-2">
                                    2026 — Menjadi Pesantren Modern
                                </h3>

                                <p className="text-gray-600 leading-relaxed">
                                    Menjadi lembaga pendidikan Islam modern
                                    dengan ribuan santri dan berbagai program unggulan.
                                </p>
                            </div>

                        </div>

                    </div>

                </div>
            </section>

            {/* VISI PERJUANGAN */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-6">

                    <div className="bg-green-700 rounded-3xl text-white p-12 text-center">

                        <p className="text-green-100 font-semibold mb-4">
                            Semangat Perjuangan
                        </p>

                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            Menjaga Tradisi, Membangun Masa Depan
                        </h2>

                        <p className="max-w-3xl mx-auto text-lg text-green-100 leading-relaxed">
                            Pondok pesantren terus berkembang dengan menjaga
                            nilai-nilai Islam, tradisi pesantren, dan inovasi
                            pendidikan modern demi mencetak generasi terbaik.
                        </p>

                    </div>

                </div>
            </section>

            {/* FOOTER */}
            <footer className="bg-green-900 text-white py-10">

                <div className="max-w-7xl mx-auto px-6 text-center">

                    <h2 className="text-2xl font-bold mb-3">
                        Pondok Pesantren Modern
                    </h2>

                    <p className="text-green-100">
                        © 2026 Semua Hak Dilindungi
                    </p>

                </div>

            </footer>

        </div>
    );
};

export default HistoryPage;