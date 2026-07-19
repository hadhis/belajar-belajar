import { Outlet } from "react-router-dom";

import Navbar from "../components/navigation/Navbar";
import Footer from "../components/layout/Footer";
import ScrollToTop from "../components/layout/ScrollToTop";

export default function MainLayout() {
    return (
        <>
            {/* Scroll ke atas setiap pindah halaman */}
            <ScrollToTop />

            <div className="flex min-h-screen flex-col bg-slate-50">
                {/* Header */}
                <Navbar />

                {/* Content */}
                <main className="flex-1">
                    <Outlet />
                </main>

                {/* Footer */}
                <Footer />
            </div>
        </>
    );
}