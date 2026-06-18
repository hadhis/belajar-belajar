// AboutSection.tsx

import aboutImage from "../assets/images/misnw.jpeg";

const AboutSection = () => {
    return (
        <section className="py-20 bg-gray-50">
            <div className="container mx-auto px-6 lg:px-12">
                <div className="grid lg:grid-cols-2 gap-12 items-center">

                    {/* Gambar */}
                    <div className="relative">
                        <img
                            src={aboutImage}
                            alt="YPP Al Ikhlas NW Bagik Payung"
                            className="w-full heigth:450px object-cover rounded-3xl shadow-xl"
                        />

                        <div className="absolute -bottom-6 -right-6 bg-emerald-600 text-white px-8 py-5 rounded-2xl shadow-lg">
                            <h3 className="text-3xl font-bold">1970</h3>
                            <p className="text-sm">Tahun Berdiri</p>
                        </div>
                    </div>

                    {/* Konten */}
                    <div>
                        <span className="inline-block px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-semibold mb-4">
                            Tentang Kami
                        </span>

                        <h2 className="text-4xl lg:text-5xl font-bold text-gray-800 leading-tight mb-6">
                            Tentang YPP Al Ikhlas NW Bagik Payung
                        </h2>

                        <p className="text-gray-600 text-lg leading-relaxed mb-6">
                            Yayasan Pondok Pesantren (YPP) Al Ikhlas NW Bagik Payung berdiri sejak tahun
                            1970, merupakan penyelenggara pendidikan Islam terpadu dan
                            berjenjang mulai dari Raudlatul Athfal (RA),
                            Madrasah Ibtidaiyyah (MI), Madrasah Tsanawiyah (MTs), Madrasah
                            Aliyah (MA), Sekolah Menengah Kejuruan (SMK)serta Pondok Pesantren Tahfidzul Qur'an.
                        </p>

                        <p className="text-gray-600 leading-relaxed mb-8">
                            Dengan pengalaman lebih dari 3 dekade, YPP Al Iklas NW Bagik Payung
                            terus berkomitmen mencetak generasi yang berakhlak mulia,
                            berprestasi, dan berlandaskan nilai-nilai Islam.
                        </p>

                        <button className="bg-emerald-600 hover:bg-emerald-700 transition-all duration-300 text-white px-8 py-4 rounded-xl font-semibold shadow-lg hover:shadow-xl">
                            Selengkapnya →
                        </button>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutSection;