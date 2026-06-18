import {
    GraduationCap,
    BookOpen,
    MonitorSmartphone,
    Trophy,
    HeartHandshake,
    // Mosque,
} from "lucide-react";

const programs = [
    {
        icon: GraduationCap,
        title: "Pendidikan Formal",
        description:
            "Menyelenggarakan pendidikan formal yang berkualitas sesuai kurikulum nasional.",
    },
    // {
    //     icon: Mosque,
    //     title: "Tahfidz Al-Qur'an",
    //     description:
    //         "Program hafalan Al-Qur'an dan pembinaan karakter Islami sejak dini.",
    // },
    {
        icon: MonitorSmartphone,
        title: "Teknologi Informasi",
        description:
            "Membekali peserta didik dengan keterampilan digital dan teknologi modern.",
    },
    {
        icon: Trophy,
        title: "Pengembangan Prestasi",
        description:
            "Mendorong siswa untuk berprestasi di bidang akademik maupun non-akademik.",
    },
    {
        icon: HeartHandshake,
        title: "Pembinaan Karakter",
        description:
            "Menanamkan nilai akhlak mulia, disiplin, dan tanggung jawab.",
    },
    {
        icon: BookOpen,
        title: "Literasi & Bahasa",
        description:
            "Mengembangkan kemampuan membaca, menulis, dan berbahasa secara aktif.",
    },
];

export default function Program() {
    return (
        <section className="bg-gradient-to-b from-green-50 to-white py-20">
            <div className="container mx-auto px-6">

                {/* Heading */}
                <div className="mb-16 text-center">
                    <span className="rounded-full bg-green-100 px-4 py-2 text-sm font-medium text-green-700">
                        Program Unggulan
                    </span>

                    <h2 className="mt-4 text-4xl font-bold text-green-800 md:text-5xl">
                        Program Pendidikan
                    </h2>

                    <p className="mx-auto mt-4 max-w-3xl text-lg text-gray-600">
                        Yayasan kami menghadirkan berbagai program pendidikan
                        yang dirancang untuk membentuk generasi beriman,
                        berilmu, berakhlak, dan siap menghadapi tantangan masa depan.
                    </p>
                </div>

                {/* Program Cards */}
                <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {programs.map((program, index) => {
                        const Icon = program.icon;

                        return (
                            <div
                                key={index}
                                className="group rounded-3xl bg-white p-8 shadow-lg transition duration-300 hover:-translate-y-2 hover:shadow-2xl"
                            >
                                <div className="mb-6 inline-flex rounded-2xl bg-green-100 p-4 text-green-700 transition group-hover:bg-green-700 group-hover:text-white">
                                    <Icon size={32} />
                                </div>

                                <h3 className="mb-4 text-2xl font-bold text-green-800">
                                    {program.title}
                                </h3>

                                <p className="leading-relaxed text-gray-600">
                                    {program.description}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="mt-16 rounded-3xl bg-gradient-to-r from-green-700 to-emerald-600 p-10 text-center text-white">
                    <h3 className="text-3xl font-bold">
                        Siap Bergabung Bersama Kami?
                    </h3>

                    <p className="mx-auto mt-4 max-w-2xl text-green-100">
                        Wujudkan masa depan yang gemilang melalui pendidikan yang
                        berkualitas, berkarakter, dan berlandaskan nilai-nilai Islam.
                    </p>

                    <button className="mt-8 rounded-2xl bg-yellow-400 px-8 py-4 font-semibold text-green-900 transition hover:bg-yellow-300">
                        Daftar Sekarang
                    </button>
                </div>

            </div>
        </section>
    );
}