import { ArrowRight, GraduationCap, School, Users } from "lucide-react";
import { Link } from "react-router-dom";


const stats = [
    {
        value: "6",
        label: "Unit Pendidikan",
        icon: School,
    },
    {
        value: "120+",
        label: "Guru & Tendik",
        icon: Users,
    },
    {
        value: "1.500+",
        label: "Santri & Siswa",
        icon: GraduationCap,
    },
];

export default function WelcomeSection() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid items-center gap-14 lg:grid-cols-2">
                    {/* Foto */}
                    <div className="relative">
                        <div className="absolute -left-5 -top-5 h-28 w-28 rounded-full bg-emerald-200 blur-3xl opacity-60" />

                        <div className="overflow-hidden rounded-[32px] shadow-2xl">
                            <img
                                src="/images/profile/kepsek.jpeg"
                                alt="Ketua Yayasan"
                                className="h-[560px] w-full object-cover"
                            />
                        </div>

                        <div className="absolute bottom-6 left-6 rounded-3xl bg-white/95 px-6 py-5 shadow-xl backdrop-blur">
                            <p className="text-sm text-slate-500">
                                Ketua Yayasan
                            </p>

                            <h3 className="mt-1 text-lg font-bold text-slate-900">
                                Drs. Ahmad Fauzi
                            </h3>

                            <p className="mt-1 text-sm text-emerald-700">
                                Yayasan Pondok Pesantren
                                <br />
                                Al Ikhlas NW Bagik Payung
                            </p>
                        </div>
                    </div>

                    {/* Konten */}
                    <div>
                        <span className="rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            Sambutan Ketua Yayasan
                        </span>

                        <h2 className="mt-6 text-4xl font-bold leading-tight text-slate-900">
                            Selamat Datang di
                            <span className="block text-emerald-700">
                                Yayasan Pondok Pesantren
                                Al Ikhlas NW
                            </span>
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Alhamdulillah, kami menyambut dengan penuh rasa syukur
                            kehadiran Bapak, Ibu, dan seluruh masyarakat pada
                            website resmi Yayasan Pondok Pesantren Al Ikhlas NW
                            Bagik Payung.
                        </p>

                        <p className="mt-5 text-lg leading-8 text-slate-600">
                            Kami berkomitmen menghadirkan pendidikan Islam yang
                            unggul, berkarakter, berprestasi, dan mampu
                            melahirkan generasi yang berilmu, beriman, serta
                            siap menghadapi perkembangan zaman.
                        </p>

                        {/* Statistik */}
                        <div className="mt-10 grid grid-cols-3 gap-4">
                            {stats.map((item) => {
                                const Icon = item.icon;

                                return (
                                    <div
                                        key={item.label}
                                        className="rounded-3xl border border-slate-200 bg-slate-50 p-5 text-center transition hover:-translate-y-1 hover:border-emerald-200 hover:shadow-lg"
                                    >
                                        <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-700">
                                            <Icon size={22} />
                                        </div>

                                        <h3 className="mt-4 text-3xl font-bold text-slate-900">
                                            {item.value}
                                        </h3>

                                        <p className="mt-2 text-sm text-slate-600">
                                            {item.label}
                                        </p>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Tombol */}
                        <div className="mt-10 flex flex-wrap gap-4">
                            <Link
                                to="/profil/sambutan"
                                className="inline-flex items-center gap-2 rounded-2xl bg-emerald-700 px-6 py-3 font-semibold text-white transition hover:bg-emerald-800"
                            >
                                Baca Sambutan

                                <ArrowRight size={18} />
                            </Link>

                            <Link
                                to="/profil/sejarah"
                                className="inline-flex items-center gap-2 rounded-2xl border border-slate-300 px-6 py-3 font-semibold text-slate-700 transition hover:border-emerald-600 hover:text-emerald-700"
                            >
                                Tentang Yayasan
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}