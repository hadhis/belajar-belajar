
import { useEffect, useRef, useState } from "react";
import MegaMenu from "./MegaMenu";
import {
    BookOpen,
    Building2,
    CalendarDays,
    ChevronDown,
    ChevronRight,
    GraduationCap,
    Home,
    Images,
    Mail,
    Menu,
    Newspaper,
    School,
    Trophy,
    UserRound,
    UsersRound,
    X,
} from "lucide-react";
import {
    Link,
    NavLink,
    useLocation,
} from "react-router-dom";

interface ProfileMenuItem {
    id: number;
    label: string;
    description: string;
    href: string;
    icon: typeof Home;
}

interface MobileUnitItem {
    id: number;
    label: string;
    description: string;
    href?: string;
    icon: typeof School;
    children?: {
        id: number;
        label: string;
        href: string;
    }[];
}

const profileMenuItems: ProfileMenuItem[] = [
    {
        id: 1,
        label: "Tentang Yayasan",
        description: "Mengenal profil dan identitas yayasan.",
        href: "/profil/tentang",
        icon: Building2,
    },
    {
        id: 2,
        label: "Sejarah",
        description: "Perjalanan berdirinya yayasan.",
        href: "/profil/sejarah",
        icon: BookOpen,
    },
    {
        id: 3,
        label: "Visi dan Misi",
        description: "Arah dan tujuan pendidikan yayasan.",
        href: "/profil/visi-misi",
        icon: GraduationCap,
    },
    {
        id: 4,
        label: "Struktur Organisasi",
        description: "Susunan pengurus dan kepemimpinan.",
        href: "/profil/struktur",
        icon: UsersRound,
    },
    {
        id: 5,
        label: "Sambutan Ketua",
        description: "Pesan dari Ketua Yayasan.",
        href: "/profil/sambutan",
        icon: UserRound,
    },
    {
        id: 6,
        label: "Prestasi",
        description: "Pencapaian peserta didik dan lembaga.",
        href: "/profil/prestasi",
        icon: Trophy,
    },
];

const mobileUnitItems: MobileUnitItem[] = [
    {
        id: 1,
        label: "RA NW",
        description: "Raudhatul Athfal Nahdlatul Wathan",
        href: "/unit/ra",
        icon: School,
    },
    {
        id: 2,
        label: "MI NW",
        description: "Madrasah Ibtidaiyah Nahdlatul Wathan",
        icon: BookOpen,
        children: [
            {
                id: 1,
                label: "MI NW 01 Bagik Payung",
                href: "/unit/mi/mi-nw-01",
            },
            {
                id: 2,
                label: "MI NW 02 Bagik Payung",
                href: "/unit/mi/mi-nw-02",
            },
        ],
    },
    {
        id: 3,
        label: "MTs NW",
        description: "Madrasah Tsanawiyah Nahdlatul Wathan",
        href: "/unit/mts",
        icon: Building2,
    },
    {
        id: 4,
        label: "MA NW",
        description: "Madrasah Aliyah Nahdlatul Wathan",
        href: "/unit/ma",
        icon: GraduationCap,
    },
    {
        id: 5,
        label: "SMK Al Ikhlas NW",
        description: "Sekolah Menengah Kejuruan",
        href: "/unit/smk",
        icon: School,
    },
    {
        id: 6,
        label: "Pondok Pesantren",
        description: "Pendidikan dan pembinaan santri",
        href: "/unit/pondok-pesantren",
        icon: BookOpen,
    },
];

const mainNavigation = [
    {
        id: 1,
        label: "Beranda",
        href: "/",
        icon: Home,
    },
    {
        id: 2,
        label: "Program Unggulan",
        href: "/program",
        icon: GraduationCap,
    },
    {
        id: 3,
        label: "Berita",
        href: "/berita",
        icon: Newspaper,
    },
    {
        id: 4,
        label: "Galeri",
        href: "/galeri",
        icon: Images,
    },
    {
        id: 5,
        label: "Kontak",
        href: "/kontak",
        icon: Mail,
    },
];

export default function Navbar() {
    const location = useLocation();
    const profileRef = useRef<HTMLDivElement>(null);

    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isProfileOpen, setIsProfileOpen] = useState(false);
    const [openMenu, setOpenMenu] = useState<string | null>(null);
    const [isMobileProfileOpen, setIsMobileProfileOpen] =
        useState(false);
    const [isMobileUnitOpen, setIsMobileUnitOpen] =
        useState(false);
    const [isMobileMIOpen, setIsMobileMIOpen] =
        useState(false);

    const isProfileActive =
        location.pathname.startsWith("/profil");

    const isUnitActive =
        location.pathname.startsWith("/unit");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 24);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        setIsMobileOpen(false);
        setIsProfileOpen(false);
        setIsMobileProfileOpen(false);
        setIsMobileUnitOpen(false);
        setIsMobileMIOpen(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (
                profileRef.current &&
                !profileRef.current.contains(
                    event.target as Node,
                )
            ) {
                setIsProfileOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleClickOutside,
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleClickOutside,
            );
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMobileOpen
            ? "hidden"
            : "";

        return () => {
            document.body.style.overflow = "";
        };
    }, [isMobileOpen]);

    const desktopNavClass = ({
        isActive,
    }: {
        isActive: boolean;
    }) => {
        const active = isActive;

        return `
            relative
            flex
            items-center
            gap-1.5
            rounded-xl
            px-3
            py-2.5
            text-sm
            font-semibold
            transition-all
            duration-200
            ${isScrolled
                ? active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-700 hover:bg-slate-100 hover:text-emerald-700"
                : active
                    ? "bg-white/15 text-white"
                    : "text-white hover:bg-white/10 hover:text-emerald-100"
            }
        `;
    };

    const mobileNavClass = ({
        isActive,
    }: {
        isActive: boolean;
    }) => `
        flex
        items-center
        gap-3
        rounded-2xl
        px-4
        py-3.5
        text-sm
        font-semibold
        transition
        ${isActive
            ? "bg-emerald-50 text-emerald-700"
            : "text-slate-700 hover:bg-slate-50 hover:text-emerald-700"
        }
    `;

    return (
        <>
            <header
                className={`
                    fixed
                    inset-x-0
                    top-0
                    z-50
                    transition-all
                    duration-300
                    ${isScrolled || isMobileOpen
                        ? "border-b border-slate-200/80 bg-white/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl"
                        : "border-b border-white/10 bg-emerald-950/20 backdrop-blur-md"
                    }
                `}
            >
                {/* Top information bar */}
                <div
                    className={`
                        hidden
                        border-b
                        transition-all
                        duration-300
                        lg:block
                        ${isScrolled
                            ? "max-h-0 overflow-hidden border-transparent opacity-0"
                            : "max-h-12 border-white/10 bg-emerald-950/55 opacity-100"
                        }
                    `}
                >
                    <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-6 xl:px-8">
                        <p className="text-xs font-medium text-emerald-50/85">
                            Yayasan Pondok Pesantren Al Ikhlas
                            Nahdlatul Wathan Bagik Payung
                        </p>

                        <div className="flex items-center gap-5 text-xs text-emerald-50/80">
                            <Link
                                to="/agenda"
                                className="flex items-center gap-1.5 transition hover:text-white"
                            >
                                <CalendarDays className="h-3.5 w-3.5" />
                                Agenda
                            </Link>

                            <Link
                                to="/alumni"
                                className="flex items-center gap-1.5 transition hover:text-white"
                            >
                                <UsersRound className="h-3.5 w-3.5" />
                                Alumni
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Main navbar */}
                <nav
                    aria-label="Navigasi utama"
                    className="mx-auto max-w-7xl px-4 sm:px-6 xl:px-8"
                >
                    <div
                        className={`
                            flex
                            items-center
                            justify-between
                            transition-all
                            duration-300
                            ${isScrolled
                                ? "height:74px"
                                : "height:82px"
                            }
                        `}
                    >
                        {/* Logo */}
                        <Link
                            to="/"
                            aria-label="Kembali ke halaman beranda"
                            className="group flex min-w-0 items-center gap-3"
                        >
                            <div
                                className={`
                                    flex
                                    shrink-0
                                    items-center
                                    justify-center
                                    overflow-hidden
                                    rounded-2xl
                                    border
                                    p-1
                                    shadow-sm
                                    transition
                                    ${isScrolled
                                        ? "h-12 w-12 border-emerald-100 bg-white"
                                        : "h-13 w-13 border-white/20 bg-white/95"
                                    }
                                `}
                            >
                                <img
                                    src="/images/yppalikhlas-rbg.png"
                                    alt="Logo YPP Al Ikhlas NW"
                                    className="h-full w-full object-contain"
                                />
                            </div>

                            <div className="min-w-0">
                                <p
                                    className={`
                                        truncate
                                        text-sm
                                        font-black
                                        leading-tight
                                        transition-colors
                                        sm:text-base
                                        ${isScrolled
                                            ? "text-emerald-800"
                                            : "text-white"
                                        }
                                    `}
                                >
                                    YPP Al Ikhlas NW
                                </p>

                                <p
                                    className={`
                                        mt-0.5
                                        hidden
                                        truncate
                                        text-[11px]
                                        font-medium
                                        sm:block
                                        ${isScrolled
                                            ? "text-slate-500"
                                            : "text-emerald-100/80"
                                        }
                                    `}
                                >
                                    Bagik Payung, Lombok Timur
                                </p>
                            </div>
                        </Link>

                        {/* Desktop navigation */}
                        <div className="hidden items-center gap-0.5 xl:flex">
                            <NavLink
                                to="/"
                                end
                                className={desktopNavClass}
                            >
                                Beranda
                            </NavLink>

                            {/* Profile dropdown */}
                            <div
                                ref={profileRef}
                                className="relative"
                                onMouseEnter={() =>
                                    setIsProfileOpen(true)
                                }
                                onMouseLeave={() =>
                                    setIsProfileOpen(false)
                                }
                            >
                                <button
                                    type="button"
                                    aria-haspopup="menu"
                                    aria-expanded={isProfileOpen}
                                    onClick={() =>
                                        setIsProfileOpen(
                                            (current) => !current,
                                        )
                                    }
                                    className={`
                                        flex
                                        items-center
                                        gap-1.5
                                        rounded-xl
                                        px-3
                                        py-2.5
                                        text-sm
                                        font-semibold
                                        transition-all
                                        duration-200
                                        ${isScrolled
                                            ? isProfileActive
                                                ? "bg-emerald-50 text-emerald-700"
                                                : "text-slate-700 hover:bg-slate-100 hover:text-emerald-700"
                                            : isProfileActive
                                                ? "bg-white/15 text-white"
                                                : "text-white hover:bg-white/10 hover:text-emerald-100"
                                        }
                                    `}
                                >
                                    Profil

                                    <ChevronDown
                                        className={`
                                            h-4
                                            w-4
                                            transition-transform
                                            duration-200
                                            ${isProfileOpen
                                                ? "rotate-180"
                                                : ""
                                            }
                                        `}
                                    />
                                </button>

                                <div
                                    className={`
                                        absolute
                                        left-1/2
                                        top-full
                                        z-50
                                        width:650px
                                        -translate-x-1/2
                                        pt-4
                                        transition-all
                                        duration-200
                                        ${isProfileOpen
                                            ? "visible translate-y-0 opacity-100"
                                            : "invisible -translate-y-2 opacity-0"
                                        }
                                    `}
                                >
                                    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-4 shadow-2xl shadow-slate-900/15">
                                        <div className="mb-3 rounded-2xl bg-linear-to-br from-emerald-900 to-emerald-700 px-5 py-4">
                                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-200">
                                                Profil Yayasan
                                            </p>

                                            <p className="mt-1 text-sm font-semibold text-white">
                                                Kenali sejarah, tujuan,
                                                kepemimpinan, dan pencapaian
                                                yayasan.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-2">
                                            {profileMenuItems.map(
                                                (item) => {
                                                    const Icon =
                                                        item.icon;

                                                    return (
                                                        <NavLink
                                                            key={
                                                                item.id
                                                            }
                                                            to={
                                                                item.href
                                                            }
                                                            className={({
                                                                isActive,
                                                            }) => `
                                                                group/item
                                                                flex
                                                                items-start
                                                                gap-3
                                                                rounded-2xl
                                                                p-3
                                                                transition
                                                                ${isActive
                                                                    ? "bg-emerald-50"
                                                                    : "hover:bg-slate-50"
                                                                }
                                                            `}
                                                        >
                                                            {({
                                                                isActive,
                                                            }) => (
                                                                <>
                                                                    <div
                                                                        className={`
                                                                            flex
                                                                            h-11
                                                                            w-11
                                                                            shrink-0
                                                                            items-center
                                                                            justify-center
                                                                            rounded-xl
                                                                            transition
                                                                            ${isActive
                                                                                ? "bg-emerald-700 text-white"
                                                                                : "bg-emerald-50 text-emerald-700 group-hover/item:bg-emerald-100"
                                                                            }
                                                                        `}
                                                                    >
                                                                        <Icon className="h-5 w-5" />
                                                                    </div>

                                                                    <div className="min-w-0">
                                                                        <p
                                                                            className={`
                                                                                text-sm
                                                                                font-bold
                                                                                ${isActive
                                                                                    ? "text-emerald-800"
                                                                                    : "text-slate-900"
                                                                                }
                                                                            `}
                                                                        >
                                                                            {
                                                                                item.label
                                                                            }
                                                                        </p>

                                                                        <p className="mt-1 text-xs leading-5 text-slate-500">
                                                                            {
                                                                                item.description
                                                                            }
                                                                        </p>
                                                                    </div>
                                                                </>
                                                            )}
                                                        </NavLink>
                                                    );
                                                },
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div
                                className="relative"
                                onMouseEnter={() => setOpenMenu("unit")}
                                onMouseLeave={() => setOpenMenu(null)}
                            >
                                <button
                                    type="button"
                                    onClick={() =>
                                        setOpenMenu((current) =>
                                            current === "unit" ? null : "unit"
                                        )
                                    }
                                    className={`
            flex items-center gap-2 py-2 font-semibold
            ${isScrolled
                                            ? "text-slate-700"
                                            : "text-white"
                                        }
        `}
                                >
                                    Unit Pendidikan
                                </button>

                                <MegaMenu
                                    isOpen={openMenu === "unit"}
                                    onClose={() => setOpenMenu(null)}
                                />
                            </div>

                            <NavLink
                                to="/program"
                                className={desktopNavClass}
                            >
                                Program
                            </NavLink>

                            <NavLink
                                to="/berita"
                                className={desktopNavClass}
                            >
                                Berita
                            </NavLink>

                            <NavLink
                                to="/galeri"
                                className={desktopNavClass}
                            >
                                Galeri
                            </NavLink>

                            <NavLink
                                to="/kontak"
                                className={desktopNavClass}
                            >
                                Kontak
                            </NavLink>
                        </div>

                        {/* Desktop CTA */}
                        <div className="hidden items-center gap-3 xl:flex">
                            <Link
                                to="/ppdb"
                                className="
                                    inline-flex
                                    items-center
                                    justify-center
                                    gap-2
                                    rounded-xl
                                    bg-amber-300
                                    px-5
                                    py-3
                                    text-sm
                                    font-black
                                    text-emerald-950
                                    shadow-lg
                                    shadow-amber-950/10
                                    transition
                                    hover:-translate-y-0.5
                                    hover:bg-amber-200
                                "
                            >
                                PPDB Online
                                <ChevronRight className="h-4 w-4" />
                            </Link>
                        </div>

                        {/* Tablet navigation */}
                        <div className="hidden items-center gap-2 lg:flex xl:hidden">
                            <Link
                                to="/ppdb"
                                className="rounded-xl bg-amber-300 px-4 py-2.5 text-sm font-bold text-emerald-950"
                            >
                                PPDB
                            </Link>

                            <button
                                type="button"
                                aria-label="Buka menu navigasi"
                                aria-expanded={isMobileOpen}
                                onClick={() =>
                                    setIsMobileOpen(true)
                                }
                                className={`
                                    flex
                                    h-11
                                    w-11
                                    items-center
                                    justify-center
                                    rounded-xl
                                    border
                                    transition
                                    ${isScrolled
                                        ? "border-slate-200 bg-white text-slate-800 hover:bg-slate-100"
                                        : "border-white/20 bg-white/10 text-white hover:bg-white/20"
                                    }
                                `}
                            >
                                <Menu className="h-6 w-6" />
                            </button>
                        </div>

                        {/* Mobile button */}
                        <button
                            type="button"
                            aria-label={
                                isMobileOpen
                                    ? "Tutup menu navigasi"
                                    : "Buka menu navigasi"
                            }
                            aria-expanded={isMobileOpen}
                            onClick={() =>
                                setIsMobileOpen(
                                    (current) => !current,
                                )
                            }
                            className={`
                                flex
                                h-11
                                w-11
                                items-center
                                justify-center
                                rounded-xl
                                border
                                transition
                                lg:hidden
                                ${isScrolled || isMobileOpen
                                    ? "border-slate-200 bg-slate-50 text-slate-800"
                                    : "border-white/20 bg-white/10 text-white"
                                }
                            `}
                        >
                            {isMobileOpen ? (
                                <X className="h-6 w-6" />
                            ) : (
                                <Menu className="h-6 w-6" />
                            )}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Overlay */}
            <button
                type="button"
                aria-label="Tutup menu"
                onClick={() => setIsMobileOpen(false)}
                className={`
                    fixed
                    inset-0
                    z-40
                    bg-slate-950/50
                    backdrop-blur-sm
                    transition-opacity
                    duration-300
                    ${isMobileOpen
                        ? "visible opacity-100"
                        : "invisible opacity-0"
                    }
                `}
            />

            {/* Mobile drawer */}
            <aside
                aria-label="Menu navigasi mobile"
                className={`
                    fixed
                    bottom-0
                    right-0
                    top-0
                    z-50
                    flex
                    w-full
                    max-w-md
                    flex-col
                    bg-white
                    shadow-2xl
                    transition-transform
                    duration-300
                    lg:hidden
                    ${isMobileOpen
                        ? "translate-x-0"
                        : "translate-x-full"
                    }
                `}
            >
                {/* Drawer header */}
                <div className="flex items-center justify-between border-b border-slate-200 px-5 py-4">
                    <Link
                        to="/"
                        className="flex min-w-0 items-center gap-3"
                    >
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-100 bg-white p-1">
                            <img
                                src="/images/yppalikhlas-rbg.png"
                                alt="Logo yayasan"
                                className="h-full w-full object-contain"
                            />
                        </div>

                        <div className="min-w-0">
                            <p className="truncate text-sm font-black text-emerald-800">
                                YPP Al Ikhlas NW
                            </p>

                            <p className="truncate text-xs text-slate-500">
                                Bagik Payung
                            </p>
                        </div>
                    </Link>

                    <button
                        type="button"
                        aria-label="Tutup menu navigasi"
                        onClick={() => setIsMobileOpen(false)}
                        className="flex h-11 w-11 items-center justify-center rounded-xl bg-slate-100 text-slate-700 transition hover:bg-slate-200"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Drawer content */}
                <div className="flex-1 overflow-y-auto px-4 py-5">
                    <NavLink
                        to="/"
                        end
                        className={mobileNavClass}
                    >
                        <Home className="h-5 w-5" />
                        Beranda
                    </NavLink>

                    {/* Mobile profile */}
                    <div className="mt-1">
                        <button
                            type="button"
                            aria-expanded={isMobileProfileOpen}
                            onClick={() =>
                                setIsMobileProfileOpen(
                                    (current) => !current,
                                )
                            }
                            className={`
                                flex
                                w-full
                                items-center
                                justify-between
                                rounded-2xl
                                px-4
                                py-3.5
                                text-sm
                                font-semibold
                                transition
                                ${isProfileActive
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "text-slate-700 hover:bg-slate-50"
                                }
                            `}
                        >
                            <span className="flex items-center gap-3">
                                <Building2 className="h-5 w-5" />
                                Profil
                            </span>

                            <ChevronDown
                                className={`
                                    h-4
                                    w-4
                                    transition-transform
                                    ${isMobileProfileOpen
                                        ? "rotate-180"
                                        : ""
                                    }
                                `}
                            />
                        </button>

                        <div
                            className={`
                                grid
                                transition-all
                                duration-300
                                ${isMobileProfileOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }
                            `}
                        >
                            <div className="overflow-hidden">
                                <div className="ml-5 mt-2 space-y-1 border-l border-slate-200 pl-4">
                                    {profileMenuItems.map(
                                        (item) => {
                                            const Icon = item.icon;

                                            return (
                                                <NavLink
                                                    key={item.id}
                                                    to={item.href}
                                                    className={({
                                                        isActive,
                                                    }) => `
                                                        flex
                                                        items-center
                                                        gap-3
                                                        rounded-xl
                                                        px-3
                                                        py-3
                                                        text-sm
                                                        transition
                                                        ${isActive
                                                            ? "bg-emerald-50 font-semibold text-emerald-700"
                                                            : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
                                                        }
                                                    `}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                    {item.label}
                                                </NavLink>
                                            );
                                        },
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Mobile unit education */}
                    <div className="mt-1">
                        <button
                            type="button"
                            aria-expanded={isMobileUnitOpen}
                            onClick={() =>
                                setIsMobileUnitOpen(
                                    (current) => !current,
                                )
                            }
                            className={`
                                flex
                                w-full
                                items-center
                                justify-between
                                rounded-2xl
                                px-4
                                py-3.5
                                text-sm
                                font-semibold
                                transition
                                ${isUnitActive
                                    ? "bg-emerald-50 text-emerald-700"
                                    : "text-slate-700 hover:bg-slate-50"
                                }
                            `}
                        >
                            <span className="flex items-center gap-3">
                                <School className="h-5 w-5" />
                                Unit Pendidikan
                            </span>

                            <ChevronDown
                                className={`
                                    h-4
                                    w-4
                                    transition-transform
                                    ${isMobileUnitOpen
                                        ? "rotate-180"
                                        : ""
                                    }
                                `}
                            />
                        </button>

                        <div
                            className={`
                                grid
                                transition-all
                                duration-300
                                ${isMobileUnitOpen
                                    ? "grid-rows-[1fr] opacity-100"
                                    : "grid-rows-[0fr] opacity-0"
                                }
                            `}
                        >
                            <div className="overflow-hidden">
                                <div className="ml-5 mt-2 space-y-1 border-l border-slate-200 pl-4">
                                    {mobileUnitItems.map(
                                        (unit) => {
                                            const Icon = unit.icon;

                                            if (
                                                unit.children &&
                                                unit.children.length >
                                                0
                                            ) {
                                                return (
                                                    <div
                                                        key={unit.id}
                                                    >
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setIsMobileMIOpen(
                                                                    (
                                                                        current,
                                                                    ) =>
                                                                        !current,
                                                                )
                                                            }
                                                            className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-sm text-slate-600 transition hover:bg-slate-50 hover:text-emerald-700"
                                                        >
                                                            <span className="flex items-center gap-3">
                                                                <Icon className="h-4 w-4" />
                                                                {
                                                                    unit.label
                                                                }
                                                            </span>

                                                            <ChevronDown
                                                                className={`
                                                                    h-4
                                                                    w-4
                                                                    transition-transform
                                                                    ${isMobileMIOpen
                                                                        ? "rotate-180"
                                                                        : ""
                                                                    }
                                                                `}
                                                            />
                                                        </button>

                                                        <div
                                                            className={`
                                                                grid
                                                                transition-all
                                                                duration-300
                                                                ${isMobileMIOpen
                                                                    ? "grid-rows-[1fr] opacity-100"
                                                                    : "grid-rows-[0fr] opacity-0"
                                                                }
                                                            `}
                                                        >
                                                            <div className="overflow-hidden">
                                                                <div className="ml-7 space-y-1 border-l border-emerald-100 pl-3">
                                                                    {unit.children.map(
                                                                        (
                                                                            child,
                                                                        ) => (
                                                                            <NavLink
                                                                                key={
                                                                                    child.id
                                                                                }
                                                                                to={
                                                                                    child.href
                                                                                }
                                                                                className={({
                                                                                    isActive,
                                                                                }) => `
                                                                                    block
                                                                                    rounded-lg
                                                                                    px-3
                                                                                    py-2.5
                                                                                    text-sm
                                                                                    ${isActive
                                                                                        ? "bg-emerald-50 font-semibold text-emerald-700"
                                                                                        : "text-slate-500 hover:bg-slate-50 hover:text-emerald-700"
                                                                                    }
                                                                                `}
                                                                            >
                                                                                {
                                                                                    child.label
                                                                                }
                                                                            </NavLink>
                                                                        ),
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                );
                                            }

                                            return (
                                                <NavLink
                                                    key={unit.id}
                                                    to={unit.href ?? "/"}
                                                    className={({
                                                        isActive,
                                                    }) => `
                                                        flex
                                                        items-center
                                                        gap-3
                                                        rounded-xl
                                                        px-3
                                                        py-3
                                                        text-sm
                                                        transition
                                                        ${isActive
                                                            ? "bg-emerald-50 font-semibold text-emerald-700"
                                                            : "text-slate-600 hover:bg-slate-50 hover:text-emerald-700"
                                                        }
                                                    `}
                                                >
                                                    <Icon className="h-4 w-4" />
                                                    {unit.label}
                                                </NavLink>
                                            );
                                        },
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="my-4 h-px bg-slate-200" />

                    {mainNavigation
                        .filter(
                            (item) => item.href !== "/",
                        )
                        .map((item) => {
                            const Icon = item.icon;

                            return (
                                <NavLink
                                    key={item.id}
                                    to={item.href}
                                    className={mobileNavClass}
                                >
                                    <Icon className="h-5 w-5" />
                                    {item.label}
                                </NavLink>
                            );
                        })}
                </div>

                {/* Drawer CTA */}
                <div className="border-t border-slate-200 bg-slate-50 p-4">
                    <Link
                        to="/ppdb"
                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-700 px-5 py-4 text-sm font-black text-white shadow-lg shadow-emerald-950/15 transition hover:bg-emerald-800"
                    >
                        Daftar PPDB Online
                        <ChevronRight className="h-5 w-5" />
                    </Link>
                </div>
            </aside>
        </>
    );
}