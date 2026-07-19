import type { LucideIcon } from "lucide-react";
import {
    ArrowRight,
    Baby,
    BookOpen,
    Building2,
    GraduationCap,
    School,
    University,
} from "lucide-react";
import { Link } from "react-router-dom";

interface UnitItem {
    id: number;
    name: string;
    shortName: string;
    description: string;
    students: string;
    icon: LucideIcon;
    href: string;
    gradient: string;
}

const units: UnitItem[] = [
    {
        id: 1,
        name: "Raudhatul Athfal NW",
        shortName: "RA",
        description: "Pendidikan anak usia dini berbasis nilai-nilai Islam.",
        students: "120+ Siswa",
        icon: Baby,
        href: "/unit/ra",
        gradient: "from-pink-500 to-rose-500",
    },
    {
        id: 2,
        name: "MI NW 01 Bagik Payung",
        shortName: "MI 01",
        description: "Membentuk peserta didik yang cerdas dan berakhlak.",
        students: "280+ Siswa",
        icon: School,
        href: "/unit/mi01",
        gradient: "from-blue-500 to-cyan-500",
    },
    {
        id: 3,
        name: "MI NW 02 Bagik Payung",
        shortName: "MI 02",
        description: "Pendidikan dasar berkualitas dan berkarakter.",
        students: "240+ Siswa",
        icon: BookOpen,
        href: "/unit/mi02",
        gradient: "from-indigo-500 to-blue-500",
    },
    {
        id: 4,
        name: "MTs NW",
        shortName: "MTs",
        description: "Pendidikan menengah pertama berbasis pesantren.",
        students: "300+ Siswa",
        icon: Building2,
        href: "/unit/mts",
        gradient: "from-emerald-500 to-green-600",
    },
    {
        id: 5,
        name: "MA NW",
        shortName: "MA",
        description: "Mempersiapkan generasi Islami menuju perguruan tinggi.",
        students: "220+ Siswa",
        icon: University,
        href: "/unit/ma",
        gradient: "from-orange-500 to-amber-500",
    },
    {
        id: 6,
        name: "SMK Al Ikhlas NW",
        shortName: "SMK",
        description: "Pendidikan vokasi siap kerja dan siap melanjutkan studi.",
        students: "400+ Siswa",
        icon: GraduationCap,
        href: "/unit/smk",
        gradient: "from-violet-500 to-purple-600",
    },
];

export default function EducationUnitSection() {
    return (
        <section className="bg-slate-50 py-20 sm:py-24">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

                {/* Header */}
                <div className="mx-auto max-w-3xl text-center">
                    <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                        Unit Pendidikan
                    </span>

                    <h2 className="mt-5 text-3xl font-bold text-slate-900 sm:text-4xl lg:text-5xl">
                        Jenjang Pendidikan
                        <span className="block text-emerald-700">
                            Yayasan Pondok Pesantren Al Ikhlas NW
                        </span>
                    </h2>

                    <p className="mt-5 text-lg leading-8 text-slate-600">
                        Yayasan mengelola berbagai unit pendidikan mulai dari
                        tingkat RA hingga SMK dengan kurikulum terpadu yang
                        mengutamakan ilmu pengetahuan, karakter, dan nilai-nilai
                        keislaman.
                    </p>
                </div>

                {/* Grid Unit */}
                <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {units.map((unit) => {
                        const Icon = unit.icon;

                        return (
                            <article
                                key={unit.id}
                                className="group overflow-hidden rounded-[30px] border border-slate-200 bg-white shadow-sm transition duration-300 hover:-translate-y-2 hover:shadow-xl"
                            >
                                {/* Header */}
                                <div
                                    className={`bg-gradient-to-r ${unit.gradient} p-8 text-white`}
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
                                            <Icon size={30} />
                                        </div>

                                        <span className="rounded-full bg-white/20 px-4 py-2 text-sm font-semibold">
                                            {unit.shortName}
                                        </span>
                                    </div>

                                    <h3 className="mt-8 text-2xl font-bold">
                                        {unit.name}
                                    </h3>
                                </div>

                                {/* Body */}
                                <div className="p-7">
                                    <p className="leading-7 text-slate-600">
                                        {unit.description}
                                    </p>

                                    <div className="mt-6 flex items-center justify-between">
                                        <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700">
                                            {unit.students}
                                        </span>

                                        <Link
                                            to={unit.href}
                                            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 transition group-hover:gap-3"
                                        >
                                            Selengkapnya

                                            <ArrowRight size={17} />
                                        </Link>
                                    </div>
                                </div>
                            </article>
                        );
                    })}
                </div>

                {/* CTA */}
                <div className="mt-14 text-center">
                    <Link
                        to="/unit"
                        className="inline-flex items-center gap-2 rounded-2xl bg-emerald-700 px-7 py-3.5 font-semibold text-white transition hover:bg-emerald-800"
                    >
                        Lihat Semua Unit Pendidikan

                        <ArrowRight size={18} />
                    </Link>
                </div>
            </div>
        </section>
    );
}