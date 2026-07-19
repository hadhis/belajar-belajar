export default function SambutanKetua() {
    return (
        <section className="min-h-screen bg-gray-50 py-24">
            <div className="max-w-6xl mx-auto px-6">

                <h1 className="text-4xl font-bold text-green-700 mb-10">
                    Sambutan Ketua Yayasan
                </h1>

                <div className="bg-white rounded-2xl shadow-lg p-8 md:flex gap-8 items-center">

                    <img
                        src="/ketua-yayasan.jpg"
                        alt="Ketua Yayasan"
                        className="w-64 h-64 object-cover rounded-2xl"
                    />

                    <div>
                        <h2 className="text-2xl font-bold text-green-700">
                            Ketua Yayasan
                        </h2>

                        <p className="mt-4 text-gray-700 leading-relaxed">
                            Assalamu'alaikum Warahmatullahi Wabarakatuh.

                            Selamat datang di website resmi Yayasan Pondok
                            Pesantren Al Ikhlas Nahdlatul Wathan Bagik Payung.
                            Semoga website ini menjadi sarana informasi,
                            komunikasi, dan dakwah yang bermanfaat bagi
                            masyarakat luas.
                        </p>
                    </div>

                </div>

            </div>
        </section>
    );
}