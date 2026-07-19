
import { useState } from "react";
import type { LucideIcon } from "lucide-react";
import {
    ArrowRight,
    BookOpen,
    Building2,
    GraduationCap,
    School,
    Users,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";

import FloatingSubmenu from "./FloatingSubmenu";

interface UnitChild {
    id: number;
    label: string;
    description: string;
    href: string;
}

interface EducationUnit {
    id: number;
    label: string;
    shortLabel: string;
    description: string;
    href?: string;
    icon: LucideIcon;
    accent: string;
    iconStyle: string;
    children?: UnitChild[];
}

interface MegaMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

const educationUnits: EducationUnit[] = [
    {
        id: 1,
        label: "RA NW Bagik Payung",
        shortLabel: "RA NW",
        description:
            "Pendidikan anak usia dini berbasis nilai Islam, karakter, dan pembiasaan positif.",
        href: "/unit/ra",
        icon: School,
        accent: "from-pink-500 to-rose-500",
        iconStyle: "bg-pink-50 text-pink-600",
    },
    {
        id: 2,
        label: "MI NW Bagik Payung",
        shortLabel: "MI NW",
        description:
            "Pendidikan dasar madrasah yang memadukan ilmu umum, agama, dan pembentukan karakter.",
        icon: BookOpen,
        accent: "from-blue-500 to-cyan-500",
        iconStyle: "bg-blue-50 text-blue-600",
        children: [
            {
                id: 1,
                label: "MI NW 01 Bagik Payung",
                description:
                    "Madrasah Ibtidaiyah NW 01 Bagik Payung.",
                href: "/unit/mi/mi-nw-01",
            },
            {
                id: 2,
                label: "MI NW 02 Bagik Payung",
                description:
                    "Madrasah Ibtidaiyah NW 02 Bagik Payung.",
                href: "/unit/mi/mi-nw-02",
            },
        ],
    },
    {
        id: 3,
        label: "MTs NW Bagik Payung",
        shortLabel: "MTs NW",
        description:
            "Pendidikan menengah pertama berbasis madrasah dengan pembinaan akademik dan keagamaan.",
        href: "/unit/mts",
        icon: Building2,
        accent: "from-emerald-500 to-green-500",
        iconStyle: "bg-emerald-50 text-emerald-700",
    },
    {
        id: 4,
        label: "MA NW Bagik Payung",
        shortLabel: "MA NW",
        description:
            "Pendidikan menengah atas yang mempersiapkan peserta didik menuju perguruan tinggi.",
        href: "/unit/ma",
        icon: GraduationCap,
        accent: "from-violet-500 to-purple-500",
        iconStyle: "bg-violet-50 text-violet-600",
    },
    {
        id: 5,
        label: "SMK Al Ikhlas NW",
        shortLabel: "SMK",
        description:
            "Pendidikan kejuruan yang membekali peserta didik dengan kompetensi dan keterampilan kerja.",
        href: "/unit/smk",
        icon: School,
        accent: "from-amber-500 to-orange-500",
        iconStyle: "bg-amber-50 text-amber-700",
    },
    {
        id: 6,
        label: "Pondok Pesantren",
        shortLabel: "Ponpes",
        description:
            "Pembinaan santri melalui pendidikan agama, akhlak, kedisiplinan, dan kehidupan pesantren.",
        href: "/unit/pondok-pesantren",
        icon: Users,
        accent: "from-teal-500 to-emerald-500",
        iconStyle: "bg-teal-50 text-teal-700",
    },
];

export default function MegaMenu({
    isOpen,
    onClose,
}: MegaMenuProps) {
    const [openSubmenu, setOpenSubmenu] = useState<number | null>(
        null,
    );

    const handleClose = () => {
        setOpenSubmenu(null);
        onClose();
    };

    return (
        <div
            className={`
                absolute
                left-1/2
                top-full
                z-50
                w-[min(1180px,calc(100vw-32px))]
                -translate-x-1/2
                pt-4
                transition-all
                duration-200
                ${isOpen
                    ? "visible translate-y-0 opacity-100"
                    : "pointer-events-none invisible -translate-y-3 opacity-0"
                }
            `}
            onMouseLeave={() => setOpenSubmenu(null)}
        >
            <div className="overflow-visible rounded-[2rem] border border-slate-200 bg-white shadow-2xl shadow-slate-950/15">
                <div className="grid min-h-[430px] lg:grid-cols-[310px_1fr]">
                    {/* Panel kiri */}
                    <div className="relative overflow-hidden rounded-l-[2rem] bg-linear-to-br from-emerald-950 via-emerald-900 to-green-800 p-8 text-white">
                        <div
                            aria-hidden="true"
                            className="absolute inset-0 opacity-[0.08]"
                            style={{
                                backgroundImage:
                                    "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
                                backgroundSize: "24px 24px",
                            }}
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -left-20 -top-20 h-64 w-64 rounded-full bg-emerald-400/20 blur-3xl"
                        />

                        <div
                            aria-hidden="true"
                            className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-amber-300/15 blur-3xl"
                        />

                        <div className="relative flex h-full flex-col">
                            <div>
                                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-semibold text-emerald-100 backdrop-blur">
                                    <GraduationCap className="h-4 w-4" />
                                    Unit Pendidikan
                                </div>

                                <h2 className="mt-5 text-2xl font-black leading-tight">
                                    Pendidikan Terpadu
                                    <span className="mt-1 block text-amber-300">
                                        dari RA hingga SMK
                                    </span>
                                </h2>

                                <p className="mt-4 text-sm leading-7 text-emerald-100/80">
                                    Yayasan menyelenggarakan pendidikan
                                    berjenjang dengan landasan nilai Islam,
                                    karakter, akademik, dan keterampilan.
                                </p>
                            </div>

                            <div className="mt-auto pt-8">
                                <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur">
                                    <p className="text-xs font-semibold uppercase tracking-[0.16em] text-amber-300">
                                        YPP Al Ikhlas NW
                                    </p>

                                    <p className="mt-2 text-sm font-semibold leading-6 text-white">
                                        Membangun generasi berilmu,
                                        berakhlak, mandiri, dan berprestasi.
                                    </p>
                                </div>

                                <Link
                                    to="/unit-pendidikan"
                                    onClick={handleClose}
                                    className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-amber-300"
                                >
                                    Lihat seluruh unit
                                    <ArrowRight className="h-4 w-4" />
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Panel kanan */}
                    <div className="p-6 lg:p-8">
                        <div className="mb-6 flex items-end justify-between gap-6">
                            <div>
                                <p className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-700">
                                    Pilih Jenjang
                                </p>

                                <h3 className="mt-2 text-2xl font-black text-slate-900">
                                    Unit Pendidikan Kami
                                </h3>
                            </div>

                            <p className="hidden max-w-sm text-right text-sm leading-6 text-slate-500 xl:block">
                                Arahkan kursor atau klik unit untuk melihat
                                halaman dan pilihan sekolah.
                            </p>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
                            {educationUnits.map((unit) => {
                                const Icon = unit.icon;
                                const hasChildren =
                                    unit.children &&
                                    unit.children.length > 0;

                                return (
                                    <div
                                        key={unit.id}
                                        className="relative"
                                        onMouseEnter={() => {
                                            if (hasChildren) {
                                                setOpenSubmenu(
                                                    unit.id,
                                                );
                                            }
                                        }}
                                        onMouseLeave={() => {
                                            if (hasChildren) {
                                                setOpenSubmenu(null);
                                            }
                                        }}
                                    >
                                        {hasChildren ? (
                                            <button
                                                type="button"
                                                aria-haspopup="menu"
                                                aria-expanded={
                                                    openSubmenu ===
                                                    unit.id
                                                }
                                                onClick={() =>
                                                    setOpenSubmenu(
                                                        (
                                                            current,
                                                        ) =>
                                                            current ===
                                                                unit.id
                                                                ? null
                                                                : unit.id,
                                                    )
                                                }
                                                className="
                                                    group
                                                    relative
                                                    flex
                                                    h-full
                                                    min-h-[165px]
                                                    w-full
                                                    flex-col
                                                    overflow-hidden
                                                    rounded-2xl
                                                    border
                                                    border-slate-200
                                                    bg-white
                                                    p-5
                                                    text-left
                                                    transition-all
                                                    duration-300
                                                    hover:-translate-y-1
                                                    hover:border-emerald-200
                                                    hover:shadow-xl
                                                    hover:shadow-emerald-950/5
                                                "
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${unit.accent}`}
                                                />

                                                <div className="flex items-start justify-between gap-4">
                                                    <div
                                                        className={`flex h-12 w-12 items-center justify-center rounded-2xl ${unit.iconStyle}`}
                                                    >
                                                        <Icon className="h-6 w-6" />
                                                    </div>

                                                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500">
                                                        Pilihan
                                                    </span>
                                                </div>

                                                <h4 className="mt-4 text-base font-black text-slate-900 transition group-hover:text-emerald-700">
                                                    {unit.shortLabel}
                                                </h4>

                                                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                                                    {unit.description}
                                                </p>

                                                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-emerald-700">
                                                    Pilih madrasah
                                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                                </span>
                                            </button>
                                        ) : (
                                            <NavLink
                                                to={
                                                    unit.href ??
                                                    "/unit-pendidikan"
                                                }
                                                onClick={handleClose}
                                                className={({
                                                    isActive,
                                                }) => `
                                                    group
                                                    relative
                                                    flex
                                                    min-h-[165px]
                                                    flex-col
                                                    overflow-hidden
                                                    rounded-2xl
                                                    border
                                                    bg-white
                                                    p-5
                                                    transition-all
                                                    duration-300
                                                    hover:-translate-y-1
                                                    hover:shadow-xl
                                                    hover:shadow-emerald-950/5
                                                    ${isActive
                                                        ? "border-emerald-300 ring-2 ring-emerald-100"
                                                        : "border-slate-200 hover:border-emerald-200"
                                                    }
                                                `}
                                            >
                                                <span
                                                    aria-hidden="true"
                                                    className={`absolute inset-x-0 top-0 h-1 bg-linear-to-r ${unit.accent}`}
                                                />

                                                <div
                                                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${unit.iconStyle}`}
                                                >
                                                    <Icon className="h-6 w-6" />
                                                </div>

                                                <h4 className="mt-4 text-base font-black text-slate-900 transition group-hover:text-emerald-700">
                                                    {unit.shortLabel}
                                                </h4>

                                                <p className="mt-2 line-clamp-2 text-xs leading-5 text-slate-500">
                                                    {unit.description}
                                                </p>

                                                <span className="mt-auto inline-flex items-center gap-1.5 pt-4 text-xs font-bold text-emerald-700">
                                                    Lihat detail
                                                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                                                </span>
                                            </NavLink>
                                        )}

                                        {hasChildren && (
                                            <FloatingSubmenu
                                                isOpen={openSubmenu === unit.id}
                                                items={unit.children ?? []}
                                                onClose={() => setOpenSubmenu(null)}
                                                position="left"
                                            />
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-emerald-100 bg-emerald-50/70 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                                <p className="text-sm font-bold text-emerald-900">
                                    Pendaftaran Peserta Didik Baru
                                </p>

                                <p className="mt-1 text-xs text-emerald-700/75">
                                    Temukan informasi pendaftaran untuk
                                    masing-masing unit pendidikan.
                                </p>
                            </div>

                            <Link
                                to="/ppdb"
                                onClick={handleClose}
                                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-emerald-700 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-800"
                            >
                                Informasi PPDB
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}