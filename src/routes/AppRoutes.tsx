import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/home";
import News from "../pages/News";
import Gallery from "../pages/Gallery";
import Contact from "../pages/Contact";


import Sejarah from "../pages/profil/Sejarah";
import VisiMisi from "../pages/profil/VisiMisi";
import Struktur from "../pages/profil/Struktur";
import SambutanKetua from "../pages/profil/Sambutan";
import Prestasi from "../pages/profil/Prestasi";

export default function AppRoutes() {
    return (
        <Routes>
            <Route element={<MainLayout />}>
                <Route path="/" element={<Home />} />

                <Route path="/berita" element={<News />} />
                <Route path="/galeri" element={<Gallery />} />
                <Route path="/kontak" element={<Contact />} />

                <Route
                    path="/profil/sejarah"
                    element={<Sejarah />}
                />

                <Route
                    path="/profil/visi-misi"
                    element={<VisiMisi />}
                />

                <Route
                    path="/profil/struktur"
                    element={<Struktur />}
                />

                <Route
                    path="/profil/sambutan"
                    element={<SambutanKetua />}
                />

                <Route
                    path="/profil/prestasi"
                    element={<Prestasi />}
                />
            </Route>
        </Routes>
    );
}
