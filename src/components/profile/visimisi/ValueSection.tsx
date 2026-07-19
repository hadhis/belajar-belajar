import {
    BookOpen,
    ShieldCheck,
    Trophy,
    HeartHandshake,
} from "lucide-react";

const values = [
    {
        title: "Islami",
        description:
            "Menjadikan Al-Qur'an dan As-Sunnah sebagai landasan dalam setiap proses pendidikan.",
        icon: BookOpen,
        color: "from-green-600 to-emerald-500",
    },
    {
        title: "Amanah",
        description:
            "Mengedepankan kejujuran, tanggung jawab, dan integritas dalam menjalankan amanah pendidikan.",
        icon: ShieldCheck,
        color: "from-blue-600 to-cyan-500",
    },
    {
        title: "Berprestasi",
        description:
            "Mendorong budaya belajar, inovasi, dan pencapaian akademik maupun non-akademik.",
        icon: Trophy,
        color: "from-amber-500 to-orange-500",
    },
    {
        title: "Kolaboratif",
        description:
            "Membangun sinergi antara yayasan, masyarakat, orang tua, dan seluruh civitas pendidikan.",
        icon: HeartHandshake,
        color: "from-rose-500 to-pink-500",
    },
];

export default function ValueSection() {
    return (
        <section className="relative overflow-hidden bg-[#fafaf7] py-24">

            {/* Background Blur */}

            <div className="absolute -left-20 top-20 h-72 w-72 rounded-full bg-green-100 blur-3xl opacity-40" />
            <div className="absolute -right-20 bottom-10 h-72 w-72 rounded-full bg-amber-100 blur-3xl opacity-40" />

            <div className="relative mx-auto max-w-7xl px-6">

                {/* Heading */}

                <div className="mx-auto max-w-3xl text-center">

                    <span className="font-semibold uppercase tracking-[.35em] text-amber-500">
                        Nilai Inti
                    </span>

                    <h2 className="mt-4 text-4xl font-black text-gray-900 lg:text-5xl">
                        Core Values
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-green-700" />

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Nilai-nilai utama yang menjadi fondasi seluruh
                        aktivitas pendidikan Yayasan Pendidikan Pondok
                        Pesantren Al Ikhlas NW Bagik Payung.
                    </p>

                </div>

                {/* Cards */}

                <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-4">

                    {values.map((value, index) => {

                        const Icon = value.icon;

                        return (

                            <div
                                key={index}
                                className="
                                group
                                relative
                                overflow-hidden
                                rounded-[30px]
                                bg-white
                                p-8
                                shadow-[0_15px_50px_rgba(0,0,0,.08)]
                                transition-all
                                duration-500
                                hover:-translate-y-3
                                hover:shadow-[0_25px_70px_rgba(0,0,0,.12)]
                                "
                            >

                                {/* Decoration */}

                                <div
                                    className={`
                                    absolute
                                    -right-10
                                    -top-10
                                    h-32
                                    w-32
                                    rounded-full
                                    bg-linear-to-br
                                    ${value.color}
                                    opacity-10
                                    transition
                                    duration-500
                                    group-hover:scale-125
                                    `}
                                />

                                {/* Icon */}

                                <div
                                    className={`
                                    flex
                                    h-18
                                    w-18
                                    items-center
                                    justify-center
                                    rounded-2xl
                                    bg-linear-to-br
                                    ${value.color}
                                    text-white
                                    shadow-lg
                                    `}
                                >
                                    <Icon size={34} />
                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-2xl font-bold text-gray-900">
                                    {value.title}
                                </h3>

                                <div className="mt-4 h-1 w-14 rounded-full bg-amber-400" />

                                {/* Description */}

                                <p className="mt-6 leading-8 text-gray-600">
                                    {value.description}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>

        </section>
    );
}