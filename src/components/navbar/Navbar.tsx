import { useState } from "react";
import { Menu, X, ChevronDown, School, BookOpen, GraduationCap } from "lucide-react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b shadow-sm">
            <nav className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-20">

                    {/* LOGO */}
                    <div className="flex items-center gap-3">
                        <img
                            src="src/assets/images/yppalikhlas.jpeg"
                            className="w-12 h-12 rounded-xl"
                        />
                        <div>
                            <h1 className="font-bold text-green-700">YPP Al Ikhlas NW</h1>
                            <p className="text-xs text-green-600">Bagik Payung</p>
                        </div>
                    </div>

                    {/* MENU */}
                    <div className="hidden lg:flex items-center gap-8 font-medium">

                        <a className="hover:text-green-700 transition" href="#">
                            Beranda
                        </a>

                        {/* MEGA MENU MODERN */}
                        <div className="relative group">

                            <button className="flex items-center gap-1 hover:text-green-700 transition">
                                Unit Pendidikan
                                <ChevronDown size={18} />
                            </button>

                            {/* BACKDROP */}
                            <div className="absolute left-1/2 -translate-x-1/2 top-14 w-[900px]
                                opacity-0 translate-y-4 scale-95 pointer-events-none
                                group-hover:opacity-100 group-hover:translate-y-0 group-hover:scale-100 group-hover:pointer-events-auto
                                transition-all duration-300 ease-out">

                                {/* CONTENT */}
                                <div className="bg-white shadow-2xl rounded-2xl border overflow-hidden">

                                    {/* HEADER */}
                                    <div className="bg-green-50 px-6 py-4 border-b">
                                        <h2 className="font-bold text-green-700 text-lg">
                                            Unit Pendidikan Yayasan
                                        </h2>
                                        <p className="text-sm text-gray-500">
                                            Pilih jenjang pendidikan yang tersedia di yayasan
                                        </p>
                                    </div>

                                    {/* GRID */}
                                    <div className="grid grid-cols-4 gap-4 p-6">

                                        {/* RA */}
                                        <a href="#" className="group/item p-4 rounded-xl hover:bg-green-50 transition">
                                            <div className="flex items-center gap-2 text-green-700 font-semibold">
                                                <School size={18} />
                                                RA
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Pendidikan Anak Usia Dini
                                            </p>
                                        </a>

                                        {/* MI */}
                                        <div className="group/item p-4 rounded-xl hover:bg-green-50 transition">
                                            <div className="flex items-center gap-2 text-green-700 font-semibold">
                                                <BookOpen size={18} />
                                                MI
                                            </div>

                                            <a className="block text-sm mt-2 hover:text-green-700" href="#">
                                                MI NW 01
                                            </a>
                                            <a className="block text-sm hover:text-green-700" href="#">
                                                MI NW 02
                                            </a>
                                        </div>

                                        {/* MTs */}
                                        <a href="#" className="p-4 rounded-xl hover:bg-blue-50 transition">
                                            <div className="flex items-center gap-2 text-blue-700 font-semibold">
                                                <GraduationCap size={18} />
                                                MTs
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Pendidikan Menengah Pertama
                                            </p>
                                        </a>

                                        {/* MA */}
                                        <a href="#" className="p-4 rounded-xl hover:bg-purple-50 transition">
                                            <div className="flex items-center gap-2 text-purple-700 font-semibold">
                                                <GraduationCap size={18} />
                                                MA
                                            </div>
                                            <p className="text-xs text-gray-500 mt-1">
                                                Pendidikan Menengah Atas
                                            </p>
                                        </a>

                                    </div>

                                    {/* FOOTER */}
                                    <div className="bg-gray-50 px-6 py-3 text-sm text-gray-500 border-t">
                                        YPP Al Ikhlas NW — Membentuk generasi unggul & berakhlak
                                    </div>

                                </div>
                            </div>
                        </div>

                        <a className="hover:text-green-700 transition" href="#">Berita</a>
                        <a className="hover:text-green-700 transition" href="#">Galeri</a>
                        <a className="hover:text-green-700 transition" href="#">Kontak</a>

                    </div>

                    {/* MOBILE */}
                    <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden">
                        {isOpen ? <X /> : <Menu />}
                    </button>

                </div>

            </nav>
        </header>
    );
};

export default Navbar;