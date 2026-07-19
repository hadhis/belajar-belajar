import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assets/images/logo.png";
import {
    Menu,
    X,
    ChevronDown,
    School,
    BookOpen,
    GraduationCap,
    Building2,
} from "lucide-react";


export default function Navbar() {
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [unitOpen, setUnitOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const menus = [
        {
            name: "Beranda",
            path: "/",
        },
        {
            name: "Berita",
            path: "/berita",
        },
        {
            name: "Galeri",
            path: "/galeri",
        },
        {
            name: "Kontak",
            path: "/kontak",
        },
    ];

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500
            ${isScrolled
                    ? "bg-white/85 backdrop-blur-xl shadow-lg border-b border-gray-100"
                    : "bg-transparent"
                }`}
        >
            <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">

                {/* LOGO */}

                <Link
                    to="/"
                    className="flex items-center gap-3"
                >
                    <img
                        src={logo}
                        alt="Logo"
                        className="h-12 w-12 object-contain"
                    />

                    <div>
                        <h2
                            className={`font-bold transition-colors ${isScrolled
                                ? "text-green-700"
                                : "text-white"
                                }`}
                        >
                            YPP Al Ikhlas NW
                        </h2>

                        <p
                            className={`text-xs ${isScrolled
                                ? "text-gray-500"
                                : "text-white/80"
                                }`}
                        >
                            Bagik Payung
                        </p>
                    </div>
                </Link>

                {/* Desktop Menu */}

                <div className="hidden items-center gap-8 lg:flex">

                    {menus.map((menu) => (
                        <NavLink
                            key={menu.name}
                            to={menu.path}
                            className={({ isActive }) =>
                                `group relative font-medium transition
                                ${isScrolled
                                    ? "text-gray-700 hover:text-green-700"
                                    : "text-white hover:text-yellow-300"
                                }`
                            }
                        >
                            {({ isActive }) => (
                                <>
                                    {menu.name}

                                    <span
                                        className={`absolute -bottom-2 left-0 hight:2px rounded-full bg-green-600 transition-all duration-300
                                        ${isActive
                                                ? "w-full"
                                                : "w-0 group-hover:w-full"
                                            }`}
                                    />
                                </>
                            )}
                        </NavLink>
                    ))}

                    {/* Profil */}

                    <div className="relative group">
                        <button
                            className={`flex items-center gap-1 font-medium transition
        ${isScrolled
                                    ? "text-gray-700 hover:text-green-700"
                                    : "text-white hover:text-yellow-300"
                                }`}
                        >
                            Profil
                            <ChevronDown
                                size={18}
                                className="transition group-hover:rotate-180"
                            />
                        </button>

                        <div
                            className="
        invisible absolute left-0 top-full mt-3
        w-64 rounded-xl bg-white shadow-xl
        opacity-0 transition-all duration-300
        group-hover:visible group-hover:opacity-100
        "
                        >
                            <NavLink
                                to="/profil/sejarah"
                                className="block px-5 py-3 hover:bg-green-50"
                            >
                                Sejarah
                            </NavLink>

                            <NavLink
                                to="/profil/VisiMisi"
                                className="block px-5 py-3 hover:bg-green-50"
                            >
                                Visi & Misi
                            </NavLink>

                            <NavLink
                                to="/profil/struktur"
                                className="block px-5 py-3 hover:bg-green-50"
                            >
                                Struktur Organisasi
                            </NavLink>
                        </div>
                    </div>
                    {/* Unit Pendidikan */}

                    <div className="relative group">
                        <button
                            onClick={() => setUnitOpen(!unitOpen)}
                            className="flex w-full items-center justify-between rounded-xl px-4 py-3"
                        >
                            <span>Unit Pendidikan</span>

                            <ChevronDown
                                className={`transition ${unitOpen ? "rotate-180" : ""
                                    }`}
                            />
                        </button>

                        <div
                            className="
        invisible absolute left-0 top-full mt-3
        w-72 rounded-2xl bg-white p-2 shadow-2xl
        opacity-0 transition-all duration-300
        group-hover:visible group-hover:opacity-100
        "
                        >
                            <NavLink
                                to="/unit/ra"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-green-50"
                            >
                                <School className="h-5 w-5 text-green-600" />
                                <div>
                                    <p className="font-semibold text-gray-800">RA</p>
                                    <p className="text-xs text-gray-500">
                                        Raudhatul Athfal
                                    </p>
                                </div>
                            </NavLink>

                            <div className="group/mi relative">
                                <div className="flex cursor-pointer items-center justify-between rounded-xl px-4 py-3 transition hover:bg-blue-50">
                                    <div className="flex items-center gap-3">
                                        <BookOpen className="h-5 w-5 text-blue-600" />

                                        <div>
                                            <p className="font-semibold text-gray-800">
                                                MI
                                            </p>

                                            <p className="text-xs text-gray-500">
                                                Madrasah Ibtidaiyah
                                            </p>
                                        </div>
                                    </div>

                                    <ChevronDown className="-rotate-90 h-4 w-4 text-gray-500" />
                                </div>

                                <div className="invisible absolute left-full top-0 ml-2 w-72 rounded-2xl bg-white p-2 opacity-0 shadow-2xl transition-all duration-300 group-hover/mi:visible group-hover/mi:opacity-100">
                                <NavLink
                                    to="/unit/mi01"
                                    className="block rounded-xl px-4 py-3 transition hover:bg-green-50"
                                >
                                    <p className="font-semibold text-gray-800">
                                        MI NW 01 Bagik Payung
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Madrasah Ibtidaiyah NW 01 Bagik Payung
                                    </p>
                                </NavLink>

                                <NavLink
                                    to="/unit/mi02"
                                    className="mt-1 block rounded-xl px-4 py-3 transition hover:bg-green-50"
                                >
                                    <p className="font-semibold text-gray-800">
                                        MI NW 02 Bagik Payung
                                    </p>

                                    <p className="text-xs text-gray-500">
                                        Madrasah Ibtidaiyah NW 02 Bagik Payung
                                    </p>
                                </NavLink>
                                </div>
                            </div>

                            <NavLink
                                to="/unit/mts"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-purple-50"
                            >
                                <GraduationCap className="h-5 w-5 text-purple-600" />
                                <div>
                                    <p className="font-semibold text-gray-800">MTs</p>
                                    <p className="text-xs text-gray-500">
                                        Madrasah Tsanawiyah
                                    </p>
                                </div>
                            </NavLink>

                            <NavLink
                                to="/unit/ma"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-amber-50"
                            >
                                <GraduationCap className="h-5 w-5 text-amber-600" />
                                <div>
                                    <p className="font-semibold text-gray-800">MA</p>
                                    <p className="text-xs text-gray-500">
                                        Madrasah Aliyah
                                    </p>
                                </div>
                            </NavLink>

                            <NavLink
                                to="/unit/smk"
                                className="flex items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-rose-50"
                            >
                                <Building2 className="h-5 w-5 text-rose-600" />
                                <div>
                                    <p className="font-semibold text-gray-800">SMK</p>
                                    <p className="text-xs text-gray-500">
                                        Sekolah Menengah Kejuruan
                                    </p>
                                </div>
                            </NavLink>
                        </div>
                    </div>

                    {/* Button */}

                    <Link
                        to="/ppdb"
                        className="rounded-xl bg-green-700 px-5 py-3 font-semibold text-white transition hover:bg-green-800"
                    >
                        PPDB Online
                    </Link>

                </div>

                {/* Mobile */}

                <button
                    onClick={() => setIsMobileOpen(!isMobileOpen)}
                    className={`lg:hidden ${isScrolled
                        ? "text-green-700"
                        : "text-white"
                        }`}
                >
                    {isMobileOpen ? <X size={28} /> : <Menu size={28} />}
                </button>

            </nav>

            {/* Mobile Menu */}

            <div
                className={`overflow-hidden bg-white transition-all duration-500 lg:hidden
                ${isMobileOpen
                        ? "max-hight:500px border-t"
                        : "max-h-0"
                    }`}
            >
                <div className="space-y-1 px-6 py-5">

                    {menus.map((menu) => (
                        <NavLink
                            key={menu.name}
                            to={menu.path}
                            onClick={() => setIsMobileOpen(false)}
                            className={({ isActive }) =>
                                `block rounded-lg px-4 py-3 transition
                                ${isActive
                                    ? "bg-green-100 font-semibold text-green-700"
                                    : "hover:bg-green-50"
                                }`
                            }
                        >
                            {menu.name}
                        </NavLink>
                    ))}

                </div>
            </div>

        </header>
    );
}
