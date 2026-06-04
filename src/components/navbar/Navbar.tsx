// Navbar.tsx

import { useState } from "react";
import {
    Menu,
    X,
    ChevronDown,
    // Phone,
} from "lucide-react";

import Logo from "../../assets/image/logoNW1.jpeg";

const Navbar: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 w-full z-50">

            {/* TOP BAR */}
            {/* <div className="hidden lg:block bg-green-900 text-white">

                <div className="max-w-7xl mx-auto px-6 h-10 flex items-center justify-between text-sm">

                    <p>
                        Selamat Datang di Website Pondok Pesantren Al Ikhlas Nahdlatul Wathan bagik Payung
                    </p>

                    <div className="flex items-center gap-6">

                        <div className="flex items-center gap-2">
                            <Phone size={16} />
                            <span>+62 819 1823 7197</span>
                        </div>

                        <p>Email: yayasanalikhlasnwbagikpayung@gmail.com</p>

                    </div>

                </div>

            </div> */}

            {/* MAIN NAVBAR */}
            <nav className="bg-white/85 backdrop-blur-xl border-b border-gray-100 shadow-sm">

                <div className="max-w-7xl mx-auto px-6">

                    <div className="flex items-center justify-between h-22">

                        {/* LOGO */}
                        <div className="flex items-center gap-2 cursor-pointer">

                            <div className="relative">

                                <img
                                    src={Logo}
                                    alt="Logo"
                                    className="w-12 h-12 rounded-2xl object-cover shadow-lg border-2 border-green-100"
                                />

                                {/* EFFECT */}
                                <div className="absolute -inset-1 bg-green-400/20 blur-xl rounded-full -z-10"></div>

                            </div>

                            <div>

                                <h1 className="text-2xl font-semirabold text-green-700 leading-tight">
                                    Pontren Al Ikhlas NW Bagik Payung
                                </h1>

                                <p className="text-sm text-green-900 font-normal">
                                    Pokoknya NW Pokok NW Iman dan Taqwa
                                </p>

                            </div>

                        </div>

                        {/* DESKTOP MENU */}
                        <div className="hidden lg:flex items-center gap-10">

                            <a
                                href="#"
                                className="relative text-gray-700 hover:text-green-700 font-medium transition after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-2px after:bg-green-700 hover:after:w-full after:transition-all"
                            >
                                Beranda
                            </a>

                            {/* DROPDOWN profil*/}
                            <div className="relative group">

                                <button className="flex items-center gap-2 text-gray-700 hover:text-green-700 font-medium transition">

                                    Profil

                                    <ChevronDown size={18} />

                                </button>

                                {/* MENU */}
                                <div className="absolute top-8 left-0 bg-white shadow-2xl rounded-3xl p-6 min-w-260px hidden group-hover:flex flex-col gap-4 border border-gray-100">

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        Tentang Yayasan
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        Sejarah Pesantren
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        Visi & Misi
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        Struktur Organisasi
                                    </a>

                                </div>

                            </div>

                            {/* {Dropdown Program} */}

                            <div className="relative group">

                                <button className="flex items-center gap-1 text-gray-700 hover:text-green-700 font-medium transition">

                                    Program

                                    <ChevronDown size={18} />

                                </button>

                                {/* MENU */}
                                <div className="absolute top-8 left-0 bg-white shadow-2xl rounded-2xl p-8 min-w-260px hidden group-hover:flex flex-col gap-4 border border-gray-100">

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        RA NW Bagik Payung
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        MI NW Bagik Payung
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        MI NW 02 Bagik Payung
                                    </a>

                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        MTs NW Bagik Payung
                                    </a>
                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        MA NW Bagik Payung
                                    </a>
                                    <a
                                        href="#"
                                        className="hover:text-green-700 transition w-50 p-1 truncate"
                                    >
                                        SMK AL Ikhlas NW
                                    </a>

                                </div>

                            </div>

                            <a
                                href="#"
                                className="relative text-gray-700 hover:text-green-700 font-medium transition after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-2px after:bg-green-700 hover:after:w-full after:transition-all"
                            >
                                Galeri
                            </a>

                            <a
                                href="#"
                                className="relative text-gray-700 hover:text-green-700 font-medium transition after:absolute after:left-0 after:-bottom-2 after:w-0 after:h-2px after:bg-green-700 hover:after:w-full after:transition-all"
                            >
                                Kontak
                            </a>

                        </div>

                        {/* RIGHT BUTTON */}
                        <div className="hidden lg:flex items-center gap-4">

                            <button className="border border-green-700 text-green-700 hover:bg-green-700 hover:text-white px-6 py-3 rounded-2xl font-medium transition">

                                Login

                            </button>

                            <button className="bg-green-700 hover:bg-green-800 text-white px-7 py-3 rounded-2xl font-semibold transition shadow-lg shadow-green-200">

                                Daftar Sekarang

                            </button>

                        </div>

                        {/* MOBILE BUTTON */}
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="lg:hidden bg-green-50 p-3 rounded-2xl"
                        >

                            {isOpen ? (
                                <X size={28} />
                            ) : (
                                <Menu size={28} />
                            )}

                        </button>

                    </div>

                </div>

            </nav>

            {/* MOBILE MENU */}
            {isOpen && (

                <div className="lg:hidden bg-white border-t border-gray-100 shadow-2xl">

                    <div className="px-6 py-8 flex flex-col gap-6">

                        <a
                            href="#"
                            className="font-medium text-lg"
                        >
                            Beranda
                        </a>

                        <a
                            href="#"
                            className="font-medium text-lg"
                        >
                            Profil
                        </a>

                        <a
                            href="#"
                            className="font-medium text-lg"
                        >
                            Program
                        </a>

                        <a
                            href="#"
                            className="font-medium text-lg"
                        >
                            Galeri
                        </a>

                        <a
                            href="#"
                            className="font-medium text-lg"
                        >
                            Kontak
                        </a>

                        <div className="flex flex-col gap-4 mt-4">

                            <button className="border border-green-700 text-green-700 py-3 rounded-2xl">

                                Login

                            </button>

                            <button className="bg-green-700 text-white py-3 rounded-2xl">

                                Daftar Sekarang

                            </button>

                        </div>

                    </div>

                </div>

            )}

        </header>
    );
};

export default Navbar;