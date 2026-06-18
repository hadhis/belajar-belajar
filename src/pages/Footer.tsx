export default function Footer() {
    return (
        <footer className="bg-green-900 text-white">
            <div className="container mx-auto px-6 py-10">

                <div className="grid gap-8 md:grid-cols-3">

                    <div>
                        <h3 className="text-xl font-bold">
                            Pondok Pesantren Al Ikhlas NW
                        </h3>

                        <p className="mt-4 text-green-100">
                            Mencetak generasi beriman,
                            berilmu, dan berakhlak mulia.
                        </p>
                    </div>

                    <div>
                        <h3 className="mb-4 font-bold">
                            Menu Cepat
                        </h3>

                        <ul className="space-y-2">
                            <li>Beranda</li>
                            <li>Profil</li>
                            <li>PPDB</li>
                            <li>Galeri</li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="mb-4 font-bold">
                            Kontak
                        </h3>

                        <p>Bagik Payung Selatan, Lombok Timur</p>
                        <p>0819-1823-7197</p>
                        <p>info@alikhlasnw.sch.id</p>
                    </div>

                </div>

                <div className="mt-8 border-t border-green-700 pt-6 text-center">
                    © 2026 Pondok Pesantren Al Ikhlas NW.
                    All Rights Reserved.
                </div>
            </div>
        </footer>
    );
}