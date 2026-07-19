import {
    BookOpen,
    HeartHandshake,
    Landmark,
    Users,
} from "lucide-react";

const highlights = [
    {
        icon: Landmark,
        title: "Awal Berdiri",
        description:
            "Yayasan Pondok Pesantren Al Ikhlas NW Bagik Payung didirikan sebagai bentuk pengabdian kepada masyarakat melalui pendidikan yang berlandaskan nilai-nilai Islam Ahlussunnah wal Jama'ah.",
    },
    {
        icon: BookOpen,
        title: "Komitmen Pendidikan",
        description:
            "Mengembangkan pendidikan yang berkualitas mulai dari jenjang RA, MI, MTs, MA hingga SMK dengan mengintegrasikan ilmu pengetahuan dan akhlakul karimah.",
    },
    {
        icon: Users,
        title: "Peran Masyarakat",
        description:
            "Kemajuan yayasan tidak lepas dari dukungan masyarakat, wali santri, alumni, serta seluruh civitas yang terus berkontribusi dalam pengembangannya.",
    },
];

export default function InfoSejarah() {
    return (
        <section className="bg-white py-20">
            <div className="mx-auto max-w-7xl px-5 lg:px-8">
                <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
                    {/* Konten */}
                    <div>
                        <span className="inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-sm font-semibold text-emerald-700">
                            <HeartHandshake size={18} />
                            Tentang Sejarah Yayasan
                        </span>

                        <h2 className="mt-5 text-4xl font-extrabold leading-tight text-slate-900">
                            Perjalanan Pengabdian dalam
                            <span className="block text-emerald-600">
                                Membangun Generasi Islami
                            </span>
                        </h2>

                        <p className="mt-6 text-lg leading-8 text-slate-600">
                            Sejak awal berdirinya, Yayasan Pondok Pesantren Al
                            Ikhlas NW Bagik Payung berkomitmen menghadirkan
                            pendidikan yang bermutu, membentuk karakter,
                            memperkuat nilai keislaman, serta memberikan
                            kontribusi nyata bagi masyarakat.
                        </p>

                        <p className="mt-5 text-slate-600 leading-8">
                            Berawal dari kegiatan pendidikan sederhana,
                            yayasan terus berkembang menjadi lembaga yang
                            menaungi berbagai unit pendidikan dan terus
                            berinovasi mengikuti perkembangan zaman tanpa
                            meninggalkan nilai-nilai agama.
                        </p>
                    </div>

                    {/* Highlight */}
                    <div className="grid gap-6">
                        {highlights.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
                                    className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-xl"
                                >
                                    <div className="flex items-start gap-5">
                                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600 transition group-hover:bg-emerald-600 group-hover:text-white">
                                            <Icon size={28} />
                                        </div>

                                        <div>
                                            <h3 className="text-xl font-bold text-slate-900">
                                                {item.title}
                                            </h3>

                                            <p className="mt-2 leading-7 text-slate-600">
                                                {item.description}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}