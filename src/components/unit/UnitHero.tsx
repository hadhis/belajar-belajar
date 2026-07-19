import { ArrowRight, GraduationCap, School } from "lucide-react";
import { Link } from "react-router-dom";

interface UnitHeroProps {
    title: string;
    subtitle: string;
    image: string;
    badge?: string;
    level?: string;
    accreditation?: string;
    students?: string;
    teachers?: string;
}

export default function UnitHero({
    title,
    subtitle,
    image,
    badge = "Unit Pendidikan",
    level = "",
    accreditation = "Terakreditasi",
    students = "500+",
    teachers = "40+",
}: UnitHeroProps) {
    return (
        <section className="relative overflow-hidden bg-gradient-to-br from-emerald-950 via-green-900 to-emerald-700 text-white">

            {/* Background Decoration */}
            <div className="absolute inset-0">
                <div className="absolute -left-24 top-0 h-72 w-72 rounded-full bg-emerald-400/10 blur-3xl" />
                <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-lime-300/10 blur-3xl" />
            </div>

            <div className="relative mx-auto max-w-7xl px-6 pt-32 pb-20">

                <div className="grid items-center gap-12 lg:grid-cols-2">

                    {/* LEFT */}
                    <div>

                        {/* Badge */}
                        <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 backdrop-blur">
                            <School size={18} />
                            <span className="text-sm font-medium">
                                {badge}
                            </span>
                        </div>

                        {/* Breadcrumb */}
                        <div className="mt-6 flex flex-wrap items-center gap-2 text-sm text-emerald-200">
                            <Link
                                to="/"
                                className="hover:text-white transition"
                            >
                                Beranda
                            </Link>

                            <span>/</span>

                            <Link
                                to="/unit"
                                className="hover:text-white transition"
                            >
                                Unit Pendidikan
                            </Link>

                            <span>/</span>

                            <span className="font-semibold text-white">
                                {title}
                            </span>
                        </div>

                        {/* Title */}
                        <h1 className="mt-6 text-4xl font-extrabold leading-tight md:text-5xl xl:text-6xl">
                            {title}
                        </h1>

                        {/* Subtitle */}
                        <p className="mt-6 max-w-2xl text-lg leading-8 text-emerald-100">
                            {subtitle}
                        </p>

                        {/* Info */}
                        <div className="mt-8 flex flex-wrap gap-4">

                            <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
                                <p className="text-xs uppercase tracking-wide text-emerald-200">
                                    Jenjang
                                </p>

                                <p className="mt-1 font-semibold">
                                    {level}
                                </p>
                            </div>

                            <div className="rounded-2xl bg-white/10 px-5 py-4 backdrop-blur">
                                <p className="text-xs uppercase tracking-wide text-emerald-200">
                                    Akreditasi
                                </p>

                                <p className="mt-1 font-semibold">
                                    {accreditation}
                                </p>
                            </div>

                        </div>

                        {/* CTA */}
                        <div className="mt-10 flex flex-wrap gap-4">

                            <Link
                                to="/ppdb"
                                className="inline-flex items-center gap-2 rounded-xl bg-white px-7 py-4 font-semibold text-emerald-700 transition hover:scale-105"
                            >
                                Daftar PPDB
                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/kontak"
                                className="inline-flex items-center rounded-xl border border-white/30 px-7 py-4 font-semibold backdrop-blur transition hover:bg-white/10"
                            >
                                Hubungi Kami
                            </Link>

                        </div>

                    </div>

                    {/* RIGHT */}
                    <div className="relative">

                        <div className="overflow-hidden rounded-[32px] border border-white/20 bg-white/10 shadow-2xl backdrop-blur">

                            <img
                                src={image}
                                alt={title}
                                className="h-[500px] w-full object-cover"
                            />

                        </div>

                        {/* Floating Card */}
                        <div className="absolute -bottom-6 left-6 right-6 rounded-3xl bg-white p-6 shadow-2xl">

                            <div className="grid grid-cols-2 gap-6">

                                <div className="flex items-center gap-4">

                                    <div className="rounded-xl bg-emerald-100 p-3">
                                        <GraduationCap
                                            size={28}
                                            className="text-emerald-700"
                                        />
                                    </div>

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Peserta Didik
                                        </p>

                                        <h3 className="text-2xl font-bold text-gray-800">
                                            {students}
                                        </h3>

                                    </div>

                                </div>

                                <div className="flex items-center gap-4">

                                    <div className="rounded-xl bg-emerald-100 p-3">
                                        <School
                                            size={28}
                                            className="text-emerald-700"
                                        />
                                    </div>

                                    <div>

                                        <p className="text-sm text-gray-500">
                                            Guru
                                        </p>

                                        <h3 className="text-2xl font-bold text-gray-800">
                                            {teachers}
                                        </h3>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                </div>

            </div>

        </section>
    );
}