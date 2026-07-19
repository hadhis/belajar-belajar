import {
    ArrowRight,
    BookOpen,
    Camera,
    GraduationCap,
    Mail,
    Newspaper,
    Trophy,
} from "lucide-react";
import { Link } from "react-router-dom";

interface QuickMenuItem {
    title: string;
    description: string;
    icon: React.ElementType;
    href: string;
    color: string;
}

const menus: QuickMenuItem[] = [
    {
        title: "PPDB",
        description: "Pendaftaran peserta didik baru.",
        icon: GraduationCap,
        href: "/ppdb",
        color: "bg-emerald-100 text-emerald-700",
    },
    {
        title: "Unit Pendidikan",
        description: "RA, MI, MTs, MA, dan SMK.",
        icon: BookOpen,
        href: "/unit",
        color: "bg-blue-100 text-blue-700",
    },
    {
        title: "Berita",
        description: "Informasi dan kegiatan terbaru.",
        icon: Newspaper,
        href: "/berita",
        color: "bg-orange-100 text-orange-700",
    },
    {
        title: "Galeri",
        description: "Foto kegiatan yayasan.",
        icon: Camera,
        href: "/galeri",
        color: "bg-purple-100 text-purple-700",
    },
    {
        title: "Prestasi",
        description: "Prestasi santri dan siswa.",
        icon: Trophy,
        href: "/profil/prestasi",
        color: "bg-yellow-100 text-yellow-700",
    },
    {
        title: "Kontak",
        description: "Hubungi kami.",
        icon: Mail,
        href: "/kontak",
        color: "bg-rose-100 text-rose-700",
    },
];

export default function QuickMenu() {
    return (
        <section className="-mt-16 relative z-20 pb-20">
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                    {menus.map((menu) => {
                        const Icon = menu.icon;

                        return (
                            <Link
                                key={menu.title}
                                to={menu.href}
                                className="group rounded-3xl border border-slate-200 bg-white p-6 shadow-lg transition-all duration-300 hover:-translate-y-2 hover:border-emerald-200 hover:shadow-2xl"
                            >
                                <div
                                    className={`flex h-16 w-16 items-center justify-center rounded-2xl ${menu.color}`}
                                >
                                    <Icon size={30} />
                                </div>

                                <h3 className="mt-6 text-lg font-bold text-slate-900">
                                    {menu.title}
                                </h3>

                                <p className="mt-2 text-sm leading-6 text-slate-500">
                                    {menu.description}
                                </p>

                                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-emerald-700 transition group-hover:gap-3">
                                    Lihat

                                    <ArrowRight size={16} />
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}