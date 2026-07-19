import {
    BookOpen,
    GraduationCap,
    Users,
    Building2,
    Globe2,
    HeartHandshake,
} from "lucide-react";

const missions = [
    {
        icon: BookOpen,
        title: "Pendidikan Islami",
        description:
            "Menyelenggarakan pendidikan yang berlandaskan Al-Qur'an dan As-Sunnah untuk membentuk insan yang beriman dan bertakwa.",
    },
    {
        icon: GraduationCap,
        title: "Mutu Pendidikan",
        description:
            "Meningkatkan kualitas proses pembelajaran agar menghasilkan lulusan yang unggul, cerdas, dan berprestasi.",
    },
    {
        icon: Users,
        title: "Pengembangan SDM",
        description:
            "Mengembangkan kompetensi guru, tenaga kependidikan, dan seluruh sumber daya manusia secara berkelanjutan.",
    },
    {
        icon: Building2,
        title: "Sarana Modern",
        description:
            "Menyediakan sarana dan prasarana pendidikan yang nyaman, modern, aman, dan mendukung proses belajar.",
    },
    {
        icon: Globe2,
        title: "Berwawasan Global",
        description:
            "Menanamkan wawasan global tanpa meninggalkan nilai-nilai keislaman dan budaya bangsa.",
    },
    {
        icon: HeartHandshake,
        title: "Kemitraan",
        description:
            "Menjalin kerja sama dengan masyarakat, pemerintah, alumni, dan berbagai lembaga demi kemajuan pendidikan.",
    },
];

export default function MissionSection() {
    return (
        <section className="relative overflow-hidden bg-white py-24">

            {/* Background */}

            <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-green-100 blur-3xl opacity-30" />
            <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-amber-100 blur-3xl opacity-30" />

            <div className="relative mx-auto max-w-7xl px-6">

                {/* Heading */}

                <div className="mx-auto max-w-3xl text-center">

                    <span className="font-semibold uppercase tracking-[.35em] text-amber-500">
                        Langkah Kami
                    </span>

                    <h2 className="mt-4 text-4xl font-black text-gray-900 lg:text-5xl">
                        Misi Yayasan
                    </h2>

                    <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-green-700" />

                    <p className="mt-6 text-lg leading-8 text-gray-600">
                        Misi Yayasan Pendidikan Pondok Pesantren Al Ikhlas NW
                        Bagik Payung menjadi pedoman dalam mewujudkan visi
                        pendidikan Islam yang unggul dan berdaya saing.
                    </p>

                </div>

                {/* Grid */}

                <div className="mt-20 grid gap-8 md:grid-cols-2 xl:grid-cols-3">

                    {missions.map((mission, index) => {

                        const Icon = mission.icon;

                        return (

                            <div
                                key={index}
                                className="
                                group
                                relative
                                overflow-hidden
                                rounded-[32px]
                                border
                                border-gray-100
                                bg-white
                                p-8
                                shadow-[0_15px_50px_rgba(0,0,0,.06)]
                                transition-all
                                duration-500
                                hover:-translate-y-3
                                hover:border-green-200
                                hover:shadow-[0_25px_70px_rgba(0,0,0,.10)]
                                "
                            >

                                {/* Decoration */}

                                <div
                                    className="
                                    absolute
                                    -right-10
                                    -top-10
                                    h-36
                                    w-36
                                    rounded-full
                                    bg-green-50
                                    transition
                                    duration-500
                                    group-hover:scale-125
                                    "
                                />

                                {/* Number */}

                                <span
                                    className="
                                    absolute
                                    right-6
                                    top-6
                                    text-5xl
                                    font-black
                                    text-gray-100
                                    "
                                >
                                    0{index + 1}
                                </span>

                                {/* Icon */}

                                <div
                                    className="
                                    relative
                                    flex
                                    h-20
                                    w-20
                                    items-center
                                    justify-center
                                    rounded-3xl
                                    bg-gradient-to-br
                                    from-green-700
                                    to-emerald-500
                                    text-white
                                    shadow-lg
                                    transition
                                    duration-500
                                    group-hover:rotate-6
                                    group-hover:scale-110
                                    "
                                >
                                    <Icon size={36} />
                                </div>

                                {/* Title */}

                                <h3 className="mt-8 text-2xl font-bold text-gray-900">
                                    {mission.title}
                                </h3>

                                <div className="mt-4 h-1 w-14 rounded-full bg-amber-400" />

                                {/* Description */}

                                <p className="mt-6 leading-8 text-gray-600">
                                    {mission.description}
                                </p>

                            </div>

                        );

                    })}

                </div>

            </div>
        </section>
    );
}