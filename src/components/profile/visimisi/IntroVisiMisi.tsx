import {
    BookOpen,
    ShieldCheck,
    GraduationCap,
} from "lucide-react";

interface IntroVisiMisiProps {
    logo: string;
}

export default function IntroVisiMisi({
    logo,
}: IntroVisiMisiProps) {
    return (
        <section className="relative -mt-24 z-20 px-6">
            <div
                className="
                mx-auto
                max-w-7xl
                rounded-[36px]
                bg-white
                p-8
                shadow-[0_20px_60px_rgba(0,0,0,.08)]
                lg:p-10
                "
            >
                <div className="grid gap-10 lg:grid-cols-12 lg:items-center">

                    {/* Logo */}

                    <div className="flex justify-center lg:col-span-2">

                        <div
                            className="
                            flex
                            h-36
                            w-36
                            items-center
                            justify-center
                            rounded-full
                            bg-gradient-to-br
                            from-green-50
                            to-white
                            shadow-lg
                            "
                        >
                            <img
                                src={logo}
                                alt="Logo Yayasan"
                                className="h-24 w-24 object-contain"
                            />
                        </div>

                    </div>

                    {/* Description */}

                    <div className="lg:col-span-5">

                        <span className="font-semibold uppercase tracking-[.3em] text-amber-500">
                            Tentang Kami
                        </span>

                        <h2 className="mt-3 text-3xl font-black text-gray-900">
                            Visi & Misi Yayasan
                        </h2>

                        <div className="mt-5 h-1 w-20 rounded-full bg-green-700" />

                        <p className="mt-6 leading-8 text-gray-600">
                            Yayasan Pendidikan Pondok Pesantren Al Ikhlas NW
                            Bagik Payung hadir sebagai lembaga pendidikan Islam
                            yang berkomitmen mencetak generasi beriman,
                            berilmu, berakhlak mulia, serta mampu
                            menghadapi perkembangan zaman dengan tetap
                            berpegang teguh pada nilai-nilai Al-Qur'an
                            dan As-Sunnah.
                        </p>

                    </div>

                    {/* Value */}

                    <div className="grid gap-5 sm:grid-cols-3 lg:col-span-5">

                        <div
                            className="
                            rounded-3xl
                            border
                            border-green-100
                            bg-green-50
                            p-6
                            text-center
                            transition
                            duration-300
                            hover:-translate-y-2
                            hover:shadow-xl
                            "
                        >
                            <div
                                className="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-green-700
                                text-white
                                "
                            >
                                <BookOpen size={30} />
                            </div>

                            <h3 className="mt-5 font-bold text-gray-900">
                                Islami
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Berlandaskan Al-Qur'an
                                dan As-Sunnah.
                            </p>

                        </div>

                        <div
                            className="
                            rounded-3xl
                            border
                            border-green-100
                            bg-green-50
                            p-6
                            text-center
                            transition
                            duration-300
                            hover:-translate-y-2
                            hover:shadow-xl
                            "
                        >
                            <div
                                className="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-green-700
                                text-white
                                "
                            >
                                <GraduationCap size={30} />
                            </div>

                            <h3 className="mt-5 font-bold text-gray-900">
                                Berkualitas
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Pendidikan unggul dan
                                berprestasi.
                            </p>

                        </div>

                        <div
                            className="
                            rounded-3xl
                            border
                            border-green-100
                            bg-green-50
                            p-6
                            text-center
                            transition
                            duration-300
                            hover:-translate-y-2
                            hover:shadow-xl
                            "
                        >
                            <div
                                className="
                                mx-auto
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-2xl
                                bg-green-700
                                text-white
                                "
                            >
                                <ShieldCheck size={30} />
                            </div>

                            <h3 className="mt-5 font-bold text-gray-900">
                                Amanah
                            </h3>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                Mengutamakan integritas,
                                tanggung jawab dan
                                kepercayaan.
                            </p>

                        </div>

                    </div>

                </div>
            </div>
        </section>
    );
}