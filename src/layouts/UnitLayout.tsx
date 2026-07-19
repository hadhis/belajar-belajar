// src/layouts/UnitLayout.tsx

import { Outlet } from "react-router-dom";
import UnitNavbar from "../components/navigation/Navbar";
import Footer from "../components/layout/Footer";

export default function UnitLayout() {
    return (
        <>
            <UnitNavbar />

            <main>
                <Outlet />
            </main>

            <Footer />
        </>
    );
}
