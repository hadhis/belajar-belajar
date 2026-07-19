import { Quote, BookOpen, Star } from "lucide-react";

interface QuoteVisiMisiProps {
    image: string;
}

export default function QuoteSVisiMisi({
    image,
}: QuoteVisiMisiProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-green-900 via-green-800 to-emerald-700 py-28">

            {/* Background Blur */}

            <div className="absolute -left-32 top-10 h-96 w-96 rounded-full bg-green-400/20 blur-3xl" />
            <div className="absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-amber-300/20 blur-3xl" />

            <div className="relative mx-auto max-w-7xl px-6">

                <div className="grid items-center gap-16 lg:grid-cols-2">

                    {/* LEFT */}

                    <div>

                        <div
                            className="
                            inline-flex
                            items-center
                            gap-3
                            rounded-full
                            border
                            border-white/20
                            bg-white/10
                            px-5
                            py-2
                            backdrop-blur
                            "
                        >
                            <BookOpen
                                size={18}
                                className="text-amber-300"
                            />

                            <span className="text-sm font-semibold text-white">
                                Nilai-Nilai Yayasan
                            </span>

                        </div>

                        <Quote
                            size={70}
                            className="mt-8 text-amber-300"
                        />

                        <h2 className="mt-6 text-4xl font-black leading-tight text-white lg:text-5xl">
                            Pendidikan adalah jalan
                            membangun generasi
                            yang beriman,
                            berilmu,
                            dan berakhlak mulia.
                        </h2>

                        <div className="mt-8 h-1 w-24 rounded-full bg-amber-400" />

                        <p className="mt-8 text-lg leading-9 text-white/80">
                            Yayasan Pendidikan Pondok Pesantren
                            Al Ikhlas NW Bagik Payung berkomitmen
                            menjadi pusat pendidikan Islam yang
                            mencetak generasi unggul,
                            berkarakter,
                            serta mampu memberikan manfaat
                            bagi agama, bangsa, dan masyarakat.
                        </p>

                        {/* Ayat */}

                        <div
                            className="
                            mt-10
                            rounded-3xl
                            border
                            border-white/10
                            bg-white/10
                            p-6
                            backdrop-blur
                            "
                        >
                            <p className="text-lg italic leading-9 text-white">

                                "Rabbi zidnii 'ilmaa."

                            </p>

                            <p className="mt-3 text-white/70">
                                QS. Thaha : 114
                            </p>

                        </div>

                    </div>

                    {/* RIGHT */}

                    <div className="relative">

                        {/* Decoration */}

                        <div className="absolute -left-8 top-8 h-32 w-32 rounded-full border border-white/20" />

                        <div className="absolute -right-6 bottom-10 h-28 w-28 rounded-full bg-amber-300/20 blur-xl" />

                        {/* Image */}

                        <div
                            className="
                            overflow-hidden
                            rounded-[36px]
                            border
                            border-white/10
                            bg-white/10
                            shadow-[0_25px_80px_rgba(0,0,0,.35)]
                            backdrop-blur
                            "
                        >
                            <img
                                src={image}
                                alt="Al-Qur'an"
                                className="
                                h-[560px]
                                w-full
                                object-cover
                                transition
                                duration-700
                                hover:scale-105
                                "
                            />
                        </div>

                        {/* Floating Card */}

                        <div
                            className="
                            absolute
                            -left-8
                            bottom-10
                            rounded-3xl
                            bg-white
                            p-6
                            shadow-2xl
                            "
                        >

                            <div className="flex items-center gap-4">

                                <div
                                    className="
                                    flex
                                    h-14
                                    w-14
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    bg-green-700
                                    text-white
                                    "
                                >
                                    <Star size={28} />
                                </div>

                                <div>

                                    <h3 className="font-bold text-gray-900">
                                        Motto Yayasan
                                    </h3>

                                    <p className="text-sm text-gray-500">
                                        Berilmu • Beriman • Berakhlak
                                    </p>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

            {/* Bottom Wave */}

            <div className="absolute bottom-0 left-0 right-0">

                <svg
                    viewBox="0 0 1440 120"
                    className="w-full fill-white"
                >
                    <path d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L0,120Z" />
                </svg>

            </div>

        </section>
    );
}