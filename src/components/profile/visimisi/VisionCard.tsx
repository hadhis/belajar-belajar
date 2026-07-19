import { Eye, Sparkles } from "lucide-react";

export default function VisionCard() {
    return (
        <section className="relative bg-[#fafaf7] px-6 py-24">

            {/* Background Decoration */}

            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-green-100 blur-3xl opacity-40" />
            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-amber-100 blur-3xl opacity-40" />

            <div className="relative mx-auto max-w-6xl">

                {/* Heading */}

                <div className="mb-14 text-center">

                    <span className="font-semibold uppercase tracking-[.3em] text-amber-500">
                        Arah Perjalanan Kami
                    </span>

                    <h2 className="mt-4 text-4xl font-black text-gray-900 lg:text-5xl">
                        Visi Yayasan
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-green-700" />

                </div>

                {/* Card */}

                <div
                    className="
                    group
                    relative
                    overflow-hidden
                    rounded-[36px]
                    bg-white
                    p-10
                    shadow-[0_20px_60px_rgba(0,0,0,.08)]
                    transition-all
                    duration-500
                    hover:-translate-y-2
                    hover:shadow-[0_25px_80px_rgba(0,0,0,.12)]
                    lg:p-14
                    "
                >

                    {/* Decoration */}

                    <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-green-100 opacity-40" />
                    <div className="absolute -left-24 -bottom-24 h-64 w-64 rounded-full bg-amber-100 opacity-40" />

                    <div className="relative grid items-center gap-10 lg:grid-cols-[120px_1fr]">

                        {/* Icon */}

                        <div className="flex justify-center">

                            <div
                                className="
                                flex
                                h-28
                                w-28
                                items-center
                                justify-center
                                rounded-3xl
                                bg-gradient-to-br
                                from-green-700
                                to-emerald-500
                                text-white
                                shadow-xl
                                transition-transform
                                duration-500
                                group-hover:rotate-6
                                group-hover:scale-105
                                "
                            >
                                <Eye size={50} />
                            </div>

                        </div>

                        {/* Content */}

                        <div>

                            <div className="mb-6 flex items-center gap-3">

                                <Sparkles
                                    size={22}
                                    className="text-amber-500"
                                />

                                <span className="font-semibold uppercase tracking-widest text-green-700">
                                    Visi
                                </span>

                            </div>

                            <h3 className="text-3xl font-black leading-tight text-gray-900">

                                Menjadi Lembaga Pendidikan Islam
                                yang Unggul, Berkarakter,
                                Berprestasi, dan Berdaya Saing Global.

                            </h3>

                            <div className="mt-6 h-1 w-20 rounded-full bg-amber-400" />

                            <p className="mt-8 text-lg leading-9 text-gray-600">

                                Yayasan Pendidikan Pondok Pesantren
                                Al Ikhlas NW Bagik Payung berkomitmen
                                menjadi lembaga pendidikan Islam yang
                                mampu melahirkan generasi beriman,
                                bertakwa, berakhlak mulia,
                                berwawasan luas, menguasai ilmu
                                pengetahuan dan teknologi, serta
                                mampu berkontribusi bagi agama,
                                masyarakat, bangsa, dan negara.

                            </p>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}